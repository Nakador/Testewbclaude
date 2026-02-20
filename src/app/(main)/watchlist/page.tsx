"use client";

import { useState } from "react";
import { Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DragSortList } from "@/components/watchlist/DragSortList";
import { ListStats } from "@/components/watchlist/ListStats";
import { FilterPanel } from "@/components/shared/FilterPanel";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useFilters } from "@/hooks/useFilters";
import { useFilterStore } from "@/stores/filterStore";

export default function WatchlistPage() {
  const { items, stats, isLoading, error, markWatched, removeItem } =
    useWatchlist();
  const { isOpen, toggle } = useFilters("watchlist");
  const { setWatchlistSearch, watchlistSearch } = useFilterStore();
  const [editingNotes, setEditingNotes] = useState<string | null>(null);

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Watch Later</h1>
          <p className="text-muted-foreground mt-1">
            Your saved titles and watchlist
          </p>
        </div>

        {/* Stats */}
        {!isLoading && <ListStats stats={stats} />}

        {/* Search & Filters */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search your watchlist..."
                value={watchlistSearch}
                onChange={(e) => setWatchlistSearch(e.target.value)}
                className="w-full rounded-md border bg-background pl-9 pr-4 py-2 text-sm"
              />
            </div>
          </div>

          <FilterPanel
            isOpen={isOpen}
            onToggle={toggle}
            context="watchlist"
          />
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center py-8">
            <p className="text-destructive">{error}</p>
          </div>
        )}

        {/* List */}
        {!isLoading && !error && (
          <DragSortList
            items={items}
            onMarkWatched={markWatched}
            onRemove={removeItem}
            onEditNotes={(id) => setEditingNotes(id)}
          />
        )}
      </div>
    </div>
  );
}
