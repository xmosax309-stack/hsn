import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { getSignedVideoUrl } from "@/lib/r2";
import { notFound } from "next/navigation";
import { WatchClient } from "@/components/watch-client";
import { DataLoadError } from "@/components/data-load-error";
import { enrichFromEpisode } from "@/lib/from-season-4";
import { isAdminSupabaseConfigured } from "@/lib/supabase/server";

export const instant = false;

export default async function WatchPage({ params }: { params: Promise<{ episodeId: string }> }) {
  const { episodeId } = await params;
  if (!isAdminSupabaseConfigured()) {
    return (
      <DataLoadError
        title="إعداد خدمة الحلقات"
        message="لم يتم إعداد اتصال قاعدة البيانات لخدمة مشاهدة الحلقات. راجع متغيرات Supabase في إعدادات النشر."
        retryHref={`/watch/${episodeId}`}
      />
    );
  }
  const supabase = createAdminSupabaseClient();
  const { data: episode, error } = await supabase
    .from("episodes")
    .select(
      `id, episode_number, title, description, duration_seconds, thumbnail_url,
       seasons!inner (season_number, series_id),
       video_assets (is_available, r2_object_key),
       episode_markers (*)`
    )
    .eq("id", episodeId)
    .single();

  if (error && error.code !== "PGRST116") {
    return (
      <DataLoadError
        title="تعذر تحميل الحلقة"
        message="لم يستجب خادم البيانات. تحقق من اتصال الإنترنت ثم أعد المحاولة."
        retryHref={`/watch/${episodeId}`}
      />
    );
  }
  if (!episode) return notFound();

  const videoAsset = Array.isArray(episode.video_assets)
    ? episode.video_assets.find(
        (asset: { is_available: boolean; r2_object_key: string }) =>
          asset.is_available,
      )
    : null;

  if (!videoAsset) return notFound();

  let signedUrl = "";
  let r2Configured = false;
  try {
    signedUrl = await getSignedVideoUrl(videoAsset.r2_object_key);
    r2Configured = true;
  } catch {
    // R2 not configured
  }

  const markers = episode.episode_markers?.[0] ?? null;
  const seasonRelation: any = episode.seasons;
  const seasonNumber = Array.isArray(seasonRelation)
    ? seasonRelation[0]?.season_number
    : seasonRelation?.season_number;
  const enriched = seasonNumber === 4 ? enrichFromEpisode(episode) : episode;
  const episodeForClient = {
    id: episode.id,
    episode_number: episode.episode_number,
    title: enriched.title,
    description: enriched.description,
    duration_seconds: episode.duration_seconds,
    thumbnail_url: enriched.thumbnail_url,
    seasons: episode.seasons,
  };

  return (
    <WatchClient
      episode={episodeForClient}
      videoUrl={signedUrl}
      markers={markers}
      r2Configured={r2Configured}
    />
  );
}
