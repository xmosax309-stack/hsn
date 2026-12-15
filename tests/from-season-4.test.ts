import { describe, expect, it } from "vitest";
import {
  enrichFromEpisode,
  enrichFromEpisodeWithSeason,
  FROM_SEASON_4_EPISODES,
} from "@/lib/from-season-4";

describe("FROM Season 4 metadata enrichment", () => {
  it("contains curated metadata for all 10 episodes", () => {
    expect(FROM_SEASON_4_EPISODES).toHaveLength(10);
    expect(FROM_SEASON_4_EPISODES.map((episode) => episode.episodeNumber)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);
    for (const episode of FROM_SEASON_4_EPISODES) {
      expect(episode.title.trim().length).toBeGreaterThan(0);
      expect(episode.description.trim().length).toBeGreaterThan(0);
      expect(episode.thumbnailUrl).toBe(
        `/media/from/episode-${String(episode.episodeNumber).padStart(2, "0")}.jpg`,
      );
    }
  });

  it("replaces generic episode titles and fills missing fields", () => {
    const enriched = enrichFromEpisode({
      episode_number: 1,
      title: "الحلقة 1",
      description: null,
      thumbnail_url: null,
    });

    expect(enriched.title).toBe("الوصول");
    expect(enriched.description).toContain("يقلب وصول جديد");
    expect(enriched.thumbnail_url).toBe("/media/from/episode-01.jpg");
  });

  it("preserves custom values already stored in the database", () => {
    const enriched = enrichFromEpisode({
      episode_number: 2,
      title: "عنوان مخصص",
      description: "وصف مخصص",
      thumbnail_url: "/custom/episode.jpg",
    });

    expect(enriched.title).toBe("عنوان مخصص");
    expect(enriched.description).toBe("وصف مخصص");
    expect(enriched.thumbnail_url).toBe("/custom/episode.jpg");
  });

  it("only enriches rows that belong to Season 4", () => {
    const season4 = enrichFromEpisodeWithSeason({
      episode_number: 3,
      title: "الحلقة 3",
      description: null,
      thumbnail_url: null,
      seasons: { season_number: 4 },
    });
    const season1 = enrichFromEpisodeWithSeason({
      episode_number: 3,
      title: "الحلقة 3",
      description: null,
      thumbnail_url: null,
      seasons: { season_number: 1 },
    });

    expect(season4.title).toBe("نمضي بمرح");
    expect(season1.title).toBe("الحلقة 3");
    expect(season1.description).toBeNull();
  });
});
