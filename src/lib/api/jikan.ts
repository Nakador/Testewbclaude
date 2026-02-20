import { JIKAN_BASE_URL } from "@/lib/utils/constants";

export interface JikanAnime {
  mal_id: number;
  url: string;
  images: {
    jpg: { image_url: string; large_image_url: string };
    webp: { image_url: string; large_image_url: string };
  };
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  type: string;
  episodes: number | null;
  status: string;
  score: number | null;
  scored_by: number | null;
  rank: number | null;
  popularity: number | null;
  synopsis: string | null;
  year: number | null;
  genres: { mal_id: number; name: string }[];
  themes: { mal_id: number; name: string }[];
  demographics: { mal_id: number; name: string }[];
  duration: string;
  rating: string;
}

export interface JikanResponse<T> {
  data: T;
  pagination?: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
  };
}

// Simple rate limiter for Jikan (3 req/s)
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 334; // ~3 per second

async function rateLimitedFetch<T>(url: string): Promise<T> {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;
  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    await new Promise((resolve) =>
      setTimeout(resolve, MIN_REQUEST_INTERVAL - timeSinceLastRequest)
    );
  }
  lastRequestTime = Date.now();

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Jikan API error: ${response.status}`);
  }
  return response.json();
}

export async function getAnimeById(
  malId: number
): Promise<JikanAnime | null> {
  try {
    const result = await rateLimitedFetch<JikanResponse<JikanAnime>>(
      `${JIKAN_BASE_URL}/anime/${malId}`
    );
    return result.data;
  } catch {
    return null;
  }
}

export async function searchAnime(
  query: string,
  page: number = 1,
  limit: number = 25
): Promise<JikanResponse<JikanAnime[]>> {
  return rateLimitedFetch<JikanResponse<JikanAnime[]>>(
    `${JIKAN_BASE_URL}/anime?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}&sfw=true`
  );
}

export async function getTopAnime(
  filter: "airing" | "upcoming" | "bypopularity" | "favorite" = "bypopularity",
  page: number = 1
): Promise<JikanResponse<JikanAnime[]>> {
  return rateLimitedFetch<JikanResponse<JikanAnime[]>>(
    `${JIKAN_BASE_URL}/top/anime?filter=${filter}&page=${page}&sfw=true`
  );
}

export async function getAnimeByGenre(
  genreIds: number[],
  page: number = 1
): Promise<JikanResponse<JikanAnime[]>> {
  return rateLimitedFetch<JikanResponse<JikanAnime[]>>(
    `${JIKAN_BASE_URL}/anime?genres=${genreIds.join(",")}&page=${page}&order_by=score&sort=desc&sfw=true`
  );
}
