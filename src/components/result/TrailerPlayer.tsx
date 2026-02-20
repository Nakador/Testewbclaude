"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { getYouTubeEmbedUrl, getYouTubeThumbnailUrl } from "@/lib/api/youtube";
import { cn } from "@/lib/utils";

interface TrailerPlayerProps {
  videoKey: string;
  title: string;
  className?: string;
}

export function TrailerPlayer({
  videoKey,
  title,
  className,
}: TrailerPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!videoKey) return null;

  return (
    <div className={cn("relative aspect-video overflow-hidden rounded-xl", className)}>
      {isPlaying ? (
        <iframe
          src={`${getYouTubeEmbedUrl(videoKey)}?autoplay=1&rel=0`}
          title={`${title} - Trailer`}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          onClick={() => setIsPlaying(true)}
          className="group relative h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getYouTubeThumbnailUrl(videoKey, "maxres")}
            alt={`${title} trailer thumbnail`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/40">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-110">
              <Play className="h-8 w-8 fill-primary text-primary ml-1" />
            </div>
          </div>
          <span className="absolute bottom-3 left-3 rounded-md bg-black/70 px-2 py-1 text-xs font-medium text-white">
            Watch Trailer
          </span>
        </button>
      )}
    </div>
  );
}
