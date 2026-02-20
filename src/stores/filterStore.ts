"use client";

import { create } from "zustand";
import type { WatchlistSortBy, WatchlistSortOrder } from "@/types/watchlist";
import type { MediaType } from "@/types/wizard";

interface FilterState {
  // Watchlist filters
  watchlistMediaType: MediaType | "all";
  watchlistIsWatched: boolean | null;
  watchlistSortBy: WatchlistSortBy;
  watchlistSortOrder: WatchlistSortOrder;
  watchlistSearch: string;
  watchlistListId: string | null;

  // Explore filters
  exploreMediaType: "movie" | "tv" | "all";
  exploreGenreId: number | null;
  exploreTimeWindow: "day" | "week";

  // Actions
  setWatchlistMediaType: (type: MediaType | "all") => void;
  setWatchlistIsWatched: (isWatched: boolean | null) => void;
  setWatchlistSortBy: (sortBy: WatchlistSortBy) => void;
  setWatchlistSortOrder: (order: WatchlistSortOrder) => void;
  setWatchlistSearch: (search: string) => void;
  setWatchlistListId: (id: string | null) => void;
  setExploreMediaType: (type: "movie" | "tv" | "all") => void;
  setExploreGenreId: (id: number | null) => void;
  setExploreTimeWindow: (window: "day" | "week") => void;
  resetWatchlistFilters: () => void;
  resetExploreFilters: () => void;
}

export const useFilterStore = create<FilterState>()((set) => ({
  // Watchlist defaults
  watchlistMediaType: "all",
  watchlistIsWatched: null,
  watchlistSortBy: "addedAt",
  watchlistSortOrder: "desc",
  watchlistSearch: "",
  watchlistListId: null,

  // Explore defaults
  exploreMediaType: "all",
  exploreGenreId: null,
  exploreTimeWindow: "week",

  // Watchlist actions
  setWatchlistMediaType: (type) => set({ watchlistMediaType: type }),
  setWatchlistIsWatched: (isWatched) => set({ watchlistIsWatched: isWatched }),
  setWatchlistSortBy: (sortBy) => set({ watchlistSortBy: sortBy }),
  setWatchlistSortOrder: (order) => set({ watchlistSortOrder: order }),
  setWatchlistSearch: (search) => set({ watchlistSearch: search }),
  setWatchlistListId: (id) => set({ watchlistListId: id }),

  // Explore actions
  setExploreMediaType: (type) => set({ exploreMediaType: type }),
  setExploreGenreId: (id) => set({ exploreGenreId: id }),
  setExploreTimeWindow: (window) => set({ exploreTimeWindow: window }),

  // Resets
  resetWatchlistFilters: () =>
    set({
      watchlistMediaType: "all",
      watchlistIsWatched: null,
      watchlistSortBy: "addedAt",
      watchlistSortOrder: "desc",
      watchlistSearch: "",
      watchlistListId: null,
    }),

  resetExploreFilters: () =>
    set({
      exploreMediaType: "all",
      exploreGenreId: null,
      exploreTimeWindow: "week",
    }),
}));
