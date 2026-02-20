"use client";

import { useState, useEffect, useCallback } from "react";
import type { WatchlistItem, WatchlistStats } from "@/types/watchlist";
import { useFilterStore } from "@/stores/filterStore";

export function useWatchlist() {
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [stats, setStats] = useState<WatchlistStats>({
    total: 0,
    watched: 0,
    unwatched: 0,
    averageRating: null,
    genreBreakdown: {},
    estimatedWatchTime: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const filters = useFilterStore();

  const fetchWatchlist = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (filters.watchlistMediaType !== "all") {
        params.set("mediaType", filters.watchlistMediaType);
      }
      if (filters.watchlistIsWatched !== null) {
        params.set("isWatched", filters.watchlistIsWatched.toString());
      }
      params.set("sortBy", filters.watchlistSortBy);
      params.set("sortOrder", filters.watchlistSortOrder);
      if (filters.watchlistSearch) {
        params.set("search", filters.watchlistSearch);
      }

      const response = await fetch(`/api/watchlist?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to fetch watchlist");

      const data = await response.json();
      setItems(data.items);
      setStats(data.stats);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load watchlist"
      );
    } finally {
      setIsLoading(false);
    }
  }, [
    filters.watchlistMediaType,
    filters.watchlistIsWatched,
    filters.watchlistSortBy,
    filters.watchlistSortOrder,
    filters.watchlistSearch,
  ]);

  useEffect(() => {
    fetchWatchlist();
  }, [fetchWatchlist]);

  const markWatched = useCallback(
    async (id: string) => {
      const item = items.find((i) => i.id === id);
      if (!item) return;

      try {
        await fetch(`/api/watchlist/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isWatched: !item.isWatched }),
        });
        await fetchWatchlist();
      } catch {
        // Silently handle error
      }
    },
    [items, fetchWatchlist]
  );

  const removeItem = useCallback(
    async (id: string) => {
      try {
        await fetch(`/api/watchlist/${id}`, { method: "DELETE" });
        await fetchWatchlist();
      } catch {
        // Silently handle error
      }
    },
    [fetchWatchlist]
  );

  const updateNotes = useCallback(
    async (id: string, notes: string) => {
      try {
        await fetch(`/api/watchlist/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ notes }),
        });
        await fetchWatchlist();
      } catch {
        // Silently handle error
      }
    },
    [fetchWatchlist]
  );

  return {
    items,
    stats,
    isLoading,
    error,
    fetchWatchlist,
    markWatched,
    removeItem,
    updateNotes,
  };
}
