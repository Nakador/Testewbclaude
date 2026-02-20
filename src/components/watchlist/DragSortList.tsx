"use client";

import { TitleListItem } from "./TitleListItem";
import type { WatchlistItem } from "@/types/watchlist";

interface DragSortListProps {
  items: WatchlistItem[];
  onMarkWatched: (id: string) => void;
  onRemove: (id: string) => void;
  onEditNotes: (id: string) => void;
}

export function DragSortList({
  items,
  onMarkWatched,
  onRemove,
  onEditNotes,
}: DragSortListProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-lg font-medium text-muted-foreground">
          Your watchlist is empty
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Start discovering and save titles you want to watch
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <TitleListItem
          key={item.id}
          item={item}
          onMarkWatched={onMarkWatched}
          onRemove={onRemove}
          onEditNotes={onEditNotes}
        />
      ))}
    </div>
  );
}
