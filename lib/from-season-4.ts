import type { CSSProperties } from "react";

/**
 * Curated FROM Season 4 artwork and Arabic episode metadata.
 *
 * Used as a local fallback so the Season 4 pages stay complete even before the
 * Supabase seed in `supabase/setup.sql` is applied, while any non-placeholder
 * values already stored in the database still take precedence.
 */

export const FROM_POSTER_URL = "/media/from/poster.jpg";
export const FROM_BACKDROP_URL = "/media/from/backdrop.jpg";

export interface FromSeason4Episode {
  episodeNumber: number;
  title: string;
  originalTitle: string;
  description: string;
  thumbnailUrl: string;
}

export const FROM_SEASON_4_EPISODES: readonly FromSeason4Episode[] = [
  {
    episodeNumber: 1,
    title: "الوصول",
    originalTitle: "The Arrival",
    description:
      "يقلب وصول جديد أجواء البلدة رأساً على عقب، ويكافح جيد وتابيث لاستيعاب ما اكتشفاه عند شجرة الزجاجات، فيما يواجه بويد تداعيات عودة سمايلي.",
    thumbnailUrl: "/media/from/episode-01.jpg",
  },
  {
    episodeNumber: 2,
    title: "الصدع",
    originalTitle: "Fray",
    description:
      "يهزّ اكتشاف مروّع البلدة ويزيد ثقل الحقيقة التي يحملها جيد وتابيث. يعود جيم إلى الظهور من جديد، بينما تحاول أكوستا الخروج من المدينة برفقة ماري.",
    thumbnailUrl: "/media/from/episode-02.jpg",
  },
  {
    episodeNumber: 3,
    title: "نمضي بمرح",
    originalTitle: "Merrily We Go",
    description:
      "يحاول بويد إنقاذ أكوستا من نفسها، بينما تتعمّق جولي في قدراتها الجديدة. تُقدم تابيثا على مغامرة محفوفة بالمخاطر، وينضم فيكتور إلى إيثان في رحلة بحث عن إجابات.",
    thumbnailUrl: "/media/from/episode-03.jpg",
  },
  {
    episodeNumber: 4,
    title: "عن الأساطير والوحوش",
    originalTitle: "Of Myths and Monsters",
    description:
      "اكتشاف ينذر بالسوء يضع بويد ودائرته المقربة في حالة تأهّب قصوى. تبحث جولي عن وسيلة للتحكم في قدراتها الجديدة، فيما تعاني سارة مجدداً من أصوات تعذّبها في رأسها.",
    thumbnailUrl: "/media/from/episode-04.jpg",
  },
  {
    episodeNumber: 5,
    title: "يا لها من رحلة غريبة طويلة",
    originalTitle: "What a Long Strange Trip It's Been",
    description:
      "ينطلق بويد وجيد في رحلة يائسة ومذهلة بحثاً عن إجابات، بينما تتخذ مهمة جمع المؤونة من المستوطنة منعطفاً مرعباً.",
    thumbnailUrl: "/media/from/episode-05.jpg",
  },
  {
    episodeNumber: 6,
    title: "القلب صيّاد وحيد",
    originalTitle: "The Heart Is a Lonely Hunter",
    description:
      "يختلف بويد وجيد حول إمكانية الثقة بالمعرفة التي تسكن عقل جيد. وفي الوقت نفسه، تصل أخبار مقلقة من المستوطنة إلى البلدة وتلقي بظلالها على الجميع.",
    thumbnailUrl: "/media/from/episode-06.jpg",
  },
  {
    episodeNumber: 7,
    title: "أحسن الخطط",
    originalTitle: "Best Laid Plans",
    description:
      "مع خروج الماضي المقلق لتابيث وجيد إلى العلن، تبدأ الأمور بالانفلات لدى أحد سكان البلدة. ويسعى بويد إلى اختبار فرضية خطيرة.",
    thumbnailUrl: "/media/from/episode-07.jpg",
  },
  {
    episodeNumber: 8,
    title: "ثقل التاج",
    originalTitle: "Heavy Is the Head",
    description:
      "تبدأ معالم خطة خطيرة في التبلور، ويتضح حجم المخاطر التي يقبل بويد خوضها لإعادة الجميع إلى ديارهم. يجد فاتيما وهنري نفسيهما أمام مفترقين مقلقين، بينما يساعد فيكتور تابيثا وإيثان على الاستعداد للأسوأ.",
    thumbnailUrl: "/media/from/episode-08.jpg",
  },
  {
    episodeNumber: 9,
    title: "الهدوء الذي يسبق",
    originalTitle: "The Calm Before",
    description:
      "يقف سكان البلدة أمام مفترق طرق لم يشهدوا مثله من قبل، بينما يطلق بويد خطة جريئة ومحفوفة بالمخاطر.",
    thumbnailUrl: "/media/from/episode-09.jpg",
  },
  {
    episodeNumber: 10,
    title: "إذا سقطت شجرة في الغابة…",
    originalTitle: "If a Tree Falls in the Forest…",
    description:
      "تصل رحلة بويد لقيادة السكان إلى ديارهم إلى مفترق مرعب، ولن يعود أي شيء كما كان بعد الآن.",
    thumbnailUrl: "/media/from/episode-10.jpg",
  },
];

const episodesByNumber = new Map<number, FromSeason4Episode>(
  FROM_SEASON_4_EPISODES.map((episode) => [episode.episodeNumber, episode]),
);

export function getFromSeason4Episode(episodeNumber: number): FromSeason4Episode | null {
  return episodesByNumber.get(episodeNumber) ?? null;
}

export interface EnrichableEpisode {
  episode_number: number;
  title?: string | null;
  description?: string | null;
  thumbnail_url?: string | null;
}

const placeholderTitlePattern = /^الحلقة\s*[0-9٠-٩]+\s*$/;

function hasText(value?: string | null): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function isPlaceholderEpisodeTitle(title?: string | null): boolean {
  return !hasText(title) || placeholderTitlePattern.test(title.trim());
}

/**
 * Fill missing or placeholder Season 4 episode fields from the curated data.
 * Existing custom titles, descriptions, and thumbnails are preserved.
 */
export function enrichFromEpisode<T extends EnrichableEpisode>(episode: T): T {
  const meta = getFromSeason4Episode(episode.episode_number);
  if (!meta) return episode;

  const enriched: EnrichableEpisode = {
    ...episode,
    title: isPlaceholderEpisodeTitle(episode.title) ? meta.title : episode.title,
    description: hasText(episode.description) ? episode.description : meta.description,
    thumbnail_url: hasText(episode.thumbnail_url) ? episode.thumbnail_url : meta.thumbnailUrl,
  };

  return enriched as T;
}

/**
 * Apply Season 4 enrichment to rows that include a `seasons` relation, used by
 * client components loading episodes directly from Supabase.
 */
export function enrichFromEpisodeWithSeason<T extends EnrichableEpisode & { seasons?: unknown }>(
  episode: T,
): T {
  const seasons = episode.seasons;
  const season = Array.isArray(seasons) ? seasons[0] : seasons;
  const seasonNumber =
    season && typeof season === "object"
      ? (season as { season_number?: number | null }).season_number
      : undefined;
  return seasonNumber === 4 ? enrichFromEpisode(episode) : episode;
}

export function getFromPosterUrl(series?: { poster_url?: string | null } | null): string {
  return hasText(series?.poster_url) ? series.poster_url.trim() : FROM_POSTER_URL;
}

export function getFromBackdropUrl(series?: { backdrop_url?: string | null } | null): string {
  return hasText(series?.backdrop_url) ? series.backdrop_url.trim() : FROM_BACKDROP_URL;
}

export type FromHeroStyle = CSSProperties & { "--hero-backdrop"?: string };

export function getFromHeroStyle(backdropUrl?: string | null): FromHeroStyle | undefined {
  const url = hasText(backdropUrl) ? backdropUrl.trim() : FROM_BACKDROP_URL;
  if (url === FROM_BACKDROP_URL) return undefined;
  return { "--hero-backdrop": `url("${url.replace(/"/g, '\\"')}")` };
}
