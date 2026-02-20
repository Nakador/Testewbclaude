"use client";

import { useState, useEffect } from "react";
import { Loader2, History, Calendar, Film } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { RandomizeHistoryEntry } from "@/types/watchlist";

export default function HistoryPage() {
  const [history, setHistory] = useState<RandomizeHistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  async function fetchHistory() {
    try {
      const res = await fetch("/api/history");
      if (res.ok) {
        const data = await res.json();
        setHistory(data.history);
      }
    } catch {
      // Handle error silently
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <History className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold">History</h1>
        </div>
        <p className="text-muted-foreground">
          All your past randomized picks
        </p>

        {isLoading && (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {!isLoading && history.length === 0 && (
          <div className="text-center py-12">
            <Film className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-lg font-medium text-muted-foreground">
              No history yet
            </p>
            <p className="text-sm text-muted-foreground">
              Start discovering to build your history
            </p>
          </div>
        )}

        {!isLoading && history.length > 0 && (
          <div className="space-y-2">
            {history.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex items-center gap-3">
                  <div>
                    <p className="font-medium text-sm">
                      TMDB #{entry.tmdbId}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs capitalize">
                        {entry.mediaType}
                      </Badge>
                      {entry.score && (
                        <span className="text-xs text-muted-foreground">
                          Score: {entry.score}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {new Date(entry.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
