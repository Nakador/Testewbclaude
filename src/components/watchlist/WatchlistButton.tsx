"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WatchlistButtonProps {
  tmdbId: number;
  mediaType: string;
  title: string;
  posterPath: string | null;
  isInWatchlist?: boolean;
  className?: string;
}

export function WatchlistButton({
  tmdbId,
  mediaType,
  title,
  posterPath,
  isInWatchlist: initialState = false,
  className,
}: WatchlistButtonProps) {
  const [isInWatchlist, setIsInWatchlist] = useState(initialState);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = async () => {
    setIsLoading(true);
    try {
      if (isInWatchlist) {
        const res = await fetch(`/api/watchlist?tmdbId=${tmdbId}`, {
          method: "DELETE",
        });
        if (res.ok) setIsInWatchlist(false);
      } else {
        const res = await fetch("/api/watchlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ tmdbId, mediaType, title, posterPath }),
        });
        if (res.ok) setIsInWatchlist(true);
      }
    } catch {
      // Handle error silently
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      disabled={isLoading}
      className={cn("relative", className)}
      aria-label={isInWatchlist ? "Remove from watchlist" : "Add to watchlist"}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={isInWatchlist ? "filled" : "outline"}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 25 }}
        >
          <Heart
            className={cn(
              "h-5 w-5 transition-colors",
              isInWatchlist
                ? "fill-red-500 text-red-500"
                : "text-muted-foreground hover:text-red-500"
            )}
          />
        </motion.div>
      </AnimatePresence>
    </Button>
  );
}
