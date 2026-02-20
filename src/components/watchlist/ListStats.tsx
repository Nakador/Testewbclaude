"use client";

import { Film, Eye, EyeOff, Star, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatRuntime } from "@/lib/utils";
import type { WatchlistStats } from "@/types/watchlist";

interface ListStatsProps {
  stats: WatchlistStats;
}

export function ListStats({ stats }: ListStatsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      <StatCard
        icon={<Film className="h-4 w-4" />}
        label="Total"
        value={stats.total.toString()}
      />
      <StatCard
        icon={<Eye className="h-4 w-4" />}
        label="Watched"
        value={stats.watched.toString()}
      />
      <StatCard
        icon={<EyeOff className="h-4 w-4" />}
        label="Unwatched"
        value={stats.unwatched.toString()}
      />
      <StatCard
        icon={<Star className="h-4 w-4" />}
        label="Avg Rating"
        value={stats.averageRating ? stats.averageRating.toFixed(1) : "—"}
      />
      <StatCard
        icon={<Clock className="h-4 w-4" />}
        label="Watch Time"
        value={formatRuntime(stats.estimatedWatchTime)}
      />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-2 p-3">
        <div className="text-muted-foreground">{icon}</div>
        <div>
          <p className="text-lg font-bold leading-tight">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}
