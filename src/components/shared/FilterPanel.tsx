"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useFilterStore } from "@/stores/filterStore";

interface FilterPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  context: "watchlist" | "explore";
  className?: string;
}

export function FilterPanel({
  isOpen,
  onToggle,
  context,
  className,
}: FilterPanelProps) {
  const filters = useFilterStore();

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={onToggle}
          className="gap-2"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
        {isOpen && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              context === "watchlist"
                ? filters.resetWatchlistFilters()
                : filters.resetExploreFilters()
            }
            className="gap-1 text-muted-foreground"
          >
            <X className="h-3 w-3" />
            Clear
          </Button>
        )}
      </div>

      {isOpen && (
        <div className="rounded-lg border bg-card p-4 space-y-4">
          {context === "watchlist" && (
            <>
              <div className="space-y-2">
                <label className="text-sm font-medium">Media Type</label>
                <Select
                  value={filters.watchlistMediaType}
                  onValueChange={(v) =>
                    filters.setWatchlistMediaType(v as typeof filters.watchlistMediaType)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="movie">Movies</SelectItem>
                    <SelectItem value="tv">TV Series</SelectItem>
                    <SelectItem value="anime">Anime</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select
                  value={
                    filters.watchlistIsWatched === null
                      ? "all"
                      : filters.watchlistIsWatched
                        ? "watched"
                        : "unwatched"
                  }
                  onValueChange={(v) =>
                    filters.setWatchlistIsWatched(
                      v === "all" ? null : v === "watched"
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="unwatched">Unwatched</SelectItem>
                    <SelectItem value="watched">Watched</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-2">
                <label className="text-sm font-medium">Sort By</label>
                <Select
                  value={filters.watchlistSortBy}
                  onValueChange={(v) =>
                    filters.setWatchlistSortBy(v as typeof filters.watchlistSortBy)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="addedAt">Date Added</SelectItem>
                    <SelectItem value="title">Title</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="priority">Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          {context === "explore" && (
            <>
              <div className="space-y-2">
                <label className="text-sm font-medium">Media Type</label>
                <Select
                  value={filters.exploreMediaType}
                  onValueChange={(v) =>
                    filters.setExploreMediaType(v as typeof filters.exploreMediaType)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="movie">Movies</SelectItem>
                    <SelectItem value="tv">TV Series</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-2">
                <label className="text-sm font-medium">Time Window</label>
                <Select
                  value={filters.exploreTimeWindow}
                  onValueChange={(v) =>
                    filters.setExploreTimeWindow(v as typeof filters.exploreTimeWindow)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
