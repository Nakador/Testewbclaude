"use client";

import type { TMDBWatchProvider } from "@/types/tmdb";
import { getTMDBImageUrl } from "@/lib/utils/constants";
import { cn } from "@/lib/utils";

interface StreamingBadgeProps {
  providers: TMDBWatchProvider[];
  className?: string;
}

export function StreamingBadge({ providers, className }: StreamingBadgeProps) {
  if (providers.length === 0) return null;

  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        Available on
      </p>
      <div className="flex flex-wrap gap-2">
        {providers.map((provider) => (
          <div
            key={provider.provider_id}
            className="flex items-center gap-1.5 rounded-lg border bg-card px-2.5 py-1.5"
            title={provider.provider_name}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getTMDBImageUrl(provider.logo_path, "w45")}
              alt={provider.provider_name}
              className="h-5 w-5 rounded"
            />
            <span className="text-xs font-medium">
              {provider.provider_name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
