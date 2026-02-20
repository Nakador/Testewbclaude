import type { MediaType } from "./wizard";

export interface WatchlistItem {
  id: string;
  userId: string;
  tmdbId: number;
  mediaType: MediaType;
  title: string;
  posterPath: string | null;
  addedAt: string;
  notes: string | null;
  priority: number;
  isWatched: boolean;
  watchedAt: string | null;
  userRating: number | null;
  listId: string | null;
  reminderAt: string | null;
}

export interface CustomList {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  emoji: string;
  createdAt: string;
  itemCount?: number;
}

export interface RandomizeHistoryEntry {
  id: string;
  userId: string | null;
  tmdbId: number;
  mediaType: MediaType;
  filters: string;
  score: number | null;
  wasAccepted: boolean;
  createdAt: string;
}

export interface UserRating {
  id: string;
  userId: string;
  tmdbId: number;
  mediaType: MediaType;
  rating: number;
  review: string | null;
  createdAt: string;
  updatedAt: string;
}

export type WatchlistSortBy =
  | "addedAt"
  | "title"
  | "rating"
  | "year"
  | "priority";

export type WatchlistSortOrder = "asc" | "desc";

export interface WatchlistFilters {
  mediaType?: MediaType;
  isWatched?: boolean;
  listId?: string;
  sortBy: WatchlistSortBy;
  sortOrder: WatchlistSortOrder;
  search?: string;
}

export interface WatchlistStats {
  total: number;
  watched: number;
  unwatched: number;
  averageRating: number | null;
  genreBreakdown: Record<string, number>;
  estimatedWatchTime: number;
}
