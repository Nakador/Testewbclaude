"use client";

import { useState, useCallback } from "react";
import { useFilterStore } from "@/stores/filterStore";

export function useFilters(context: "watchlist" | "explore") {
  const [isOpen, setIsOpen] = useState(false);
  const store = useFilterStore();

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const hasActiveFilters = useCallback(() => {
    if (context === "watchlist") {
      return (
        store.watchlistMediaType !== "all" ||
        store.watchlistIsWatched !== null ||
        store.watchlistSortBy !== "addedAt" ||
        store.watchlistSearch.length > 0
      );
    }
    return (
      store.exploreMediaType !== "all" ||
      store.exploreGenreId !== null
    );
  }, [context, store]);

  return {
    isOpen,
    toggle,
    hasActiveFilters: hasActiveFilters(),
    close: () => setIsOpen(false),
    open: () => setIsOpen(true),
  };
}
