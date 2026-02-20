"use client";

import Image from "next/image";
import Link from "next/link";
import { MoreHorizontal, Check, Trash2, Edit, Star, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getTMDBImageUrl } from "@/lib/utils/constants";
import { cn } from "@/lib/utils";
import type { WatchlistItem } from "@/types/watchlist";

interface TitleListItemProps {
  item: WatchlistItem;
  onMarkWatched: (id: string) => void;
  onRemove: (id: string) => void;
  onEditNotes: (id: string) => void;
}

export function TitleListItem({
  item,
  onMarkWatched,
  onRemove,
  onEditNotes,
}: TitleListItemProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50",
        item.isWatched && "opacity-60"
      )}
    >
      {/* Poster */}
      <Link
        href={`/title/${item.mediaType}-${item.tmdbId}`}
        className="shrink-0"
      >
        <div className="relative w-12 h-18 rounded overflow-hidden">
          <Image
            src={getTMDBImageUrl(item.posterPath, "w185")}
            alt={item.title}
            width={48}
            height={72}
            className="object-cover"
          />
          {item.isWatched && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <Check className="h-6 w-6 text-green-400" />
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/title/${item.mediaType}-${item.tmdbId}`}
          className="font-medium text-sm hover:underline line-clamp-1"
        >
          {item.title}
        </Link>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="secondary" className="text-xs capitalize">
            {item.mediaType}
          </Badge>
          {item.userRating && (
            <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              {item.userRating}/10
            </span>
          )}
          <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {new Date(item.addedAt).toLocaleDateString()}
          </span>
        </div>
        {item.notes && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
            {item.notes}
          </p>
        )}
      </div>

      {/* Actions */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="shrink-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => onMarkWatched(item.id)}>
            <Check className="h-4 w-4 mr-2" />
            {item.isWatched ? "Mark unwatched" : "Mark as watched"}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onEditNotes(item.id)}>
            <Edit className="h-4 w-4 mr-2" />
            {item.notes ? "Edit notes" : "Add notes"}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => onRemove(item.id)}
            className="text-destructive"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Remove
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
