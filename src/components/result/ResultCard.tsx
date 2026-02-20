"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Calendar, Clock, Users, Clapperboard, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RatingBadge } from "./RatingBadge";
import { TrailerPlayer } from "./TrailerPlayer";
import { StreamingBadge } from "./StreamingBadge";
import { WatchlistButton } from "@/components/watchlist/WatchlistButton";
import { getTMDBImageUrl } from "@/lib/utils/constants";
import { formatRuntime } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { EnrichedTitle } from "@/types/tmdb";

interface ResultCardProps {
  title: EnrichedTitle;
  className?: string;
}

export function ResultCard({ title, className }: ResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, rotateY: 90, scale: 0.8 }}
      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20, duration: 0.6 }}
    >
      <Card className={cn("overflow-hidden max-w-2xl mx-auto", className)}>
        {/* Backdrop */}
        {title.backdropPath && (
          <div className="relative h-48 sm:h-64">
            <Image
              src={getTMDBImageUrl(title.backdropPath, "w1280")}
              alt={title.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

            {/* Content Rating Badge */}
            {title.contentRating && (
              <Badge
                variant="outline"
                className="absolute top-3 right-3 bg-background/80 backdrop-blur"
              >
                {title.contentRating}
              </Badge>
            )}
          </div>
        )}

        <CardContent className="relative -mt-20 p-6">
          <div className="flex gap-4">
            {/* Poster */}
            <div className="relative shrink-0 w-28 sm:w-36 aspect-[2/3] rounded-lg overflow-hidden shadow-xl border-2 border-background">
              <Image
                src={getTMDBImageUrl(title.posterPath, "w342")}
                alt={title.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Title & Meta */}
            <div className="flex-1 min-w-0 pt-16 sm:pt-20">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold leading-tight">
                    {title.title}
                  </h2>
                  {title.tagline && (
                    <p className="text-sm text-muted-foreground italic mt-1">
                      {title.tagline}
                    </p>
                  )}
                </div>
                <WatchlistButton
                  tmdbId={title.tmdbId}
                  mediaType={title.mediaType}
                  title={title.title}
                  posterPath={title.posterPath}
                />
              </div>

              {/* Meta Row */}
              <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {title.year}
                </span>
                {title.runtime && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {formatRuntime(title.runtime)}
                  </span>
                )}
                {title.seasonCount && (
                  <span className="flex items-center gap-1">
                    <Clapperboard className="h-3.5 w-3.5" />
                    {title.seasonCount} season{title.seasonCount > 1 ? "s" : ""}
                  </span>
                )}
                {title.episodeCount && (
                  <span>{title.episodeCount} episodes</span>
                )}
              </div>
            </div>
          </div>

          {/* Ratings Row */}
          <div className="flex flex-wrap gap-2 mt-4">
            <RatingBadge type="imdb" value={title.imdbRating ? `${title.imdbRating}/10` : null} />
            <RatingBadge type="rt" value={title.rottenTomatoesScore} />
            <RatingBadge type="tmdb" value={`${title.voteAverage.toFixed(1)}/10`} />
            <RatingBadge type="metascore" value={title.metascore} />
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {title.genres.map((genre) => (
              <Badge key={genre.id} variant="secondary" className="text-xs">
                {genre.name}
              </Badge>
            ))}
          </div>

          {/* Synopsis */}
          <div className="mt-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {title.overview}
            </p>
          </div>

          <Separator className="my-4" />

          {/* Cast & Director */}
          <div className="space-y-3">
            {title.director && (
              <div className="flex items-center gap-2 text-sm">
                <Clapperboard className="h-4 w-4 text-muted-foreground shrink-0" />
                <span className="text-muted-foreground">Directed by</span>
                <span className="font-medium">{title.director}</span>
              </div>
            )}

            {title.cast.length > 0 && (
              <div className="flex items-start gap-2 text-sm">
                <Users className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <span className="text-muted-foreground">Starring </span>
                  <span className="font-medium">
                    {title.cast.map((c) => c.name).join(", ")}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Trailer */}
          {title.trailerKey && (
            <div className="mt-4">
              <TrailerPlayer videoKey={title.trailerKey} title={title.title} />
            </div>
          )}

          {/* Streaming */}
          {title.watchProviders.length > 0 && (
            <div className="mt-4">
              <StreamingBadge providers={title.watchProviders} />
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
