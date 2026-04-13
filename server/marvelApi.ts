import axios from "axios";

const API_BASE = "https://marvelrivalsapi.com";

// The free tier API key — rate limited but functional for our use case
// Users can upgrade to a premium key via env var
const getApiKey = () => process.env.MARVEL_RIVALS_API_KEY || "";

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
});

export type ApiHeroStats = {
  hero_id: number;
  hero_name: string;
  hero_thumbnail: string;
  matches: number;
  wins: number;
  mvp: number;
  svp: number;
  kills: number;
  deaths: number;
  assists: number;
  play_time: number;
  damage: number;
  heal: number;
  damage_taken: number;
};

export type ApiPlayerInfo = {
  uid: number;
  name: string;
  level: string;
  icon?: {
    player_icon_id: string;
    player_icon: string;
  };
  rank?: {
    rank: string;
    image: string;
    color: string;
  };
};

export type PlayerStatsResponse = {
  uid: number;
  name: string;
  player: ApiPlayerInfo;
  isPrivate: boolean;
  heroes_ranked?: ApiHeroStats[];
  heroes_unranked?: string[];
  overall_stats?: {
    total_matches: number;
    total_wins: { wins: number };
  };
};

/**
 * Fetch player stats from MarvelRivalsAPI.
 * Returns null if the player is not found or API key is missing.
 */
export async function fetchPlayerStats(uid: string, season?: number): Promise<PlayerStatsResponse | null> {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn("[MarvelAPI] No API key configured — skipping API enrichment");
    return null;
  }

  try {
    const params: Record<string, string | number> = {};
    if (season) params.season = season;

    const { data } = await apiClient.get(`/api/v1/player/${uid}`, {
      headers: { "x-api-key": apiKey },
      params,
    });

    return data as PlayerStatsResponse;
  } catch (error: any) {
    if (error?.response?.status === 404) {
      return null;
    }
    console.error("[MarvelAPI] Failed to fetch player stats:", error?.message || error);
    return null;
  }
}

/**
 * Get hero thumbnail URL from the API base.
 */
export function getHeroThumbnailUrl(thumbnailPath: string): string {
  if (!thumbnailPath) return "";
  if (thumbnailPath.startsWith("http")) return thumbnailPath;
  return `${API_BASE}${thumbnailPath}`;
}

/**
 * Fetch all heroes metadata from the API.
 */
export async function fetchHeroesList() {
  const apiKey = getApiKey();
  if (!apiKey) return null;

  try {
    const { data } = await apiClient.get("/api/v1/heroes", {
      headers: { "x-api-key": apiKey },
    });
    return data;
  } catch (error: any) {
    console.error("[MarvelAPI] Failed to fetch heroes list:", error?.message || error);
    return null;
  }
}
