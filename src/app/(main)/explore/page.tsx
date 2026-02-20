"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Loader2, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getTMDBImageUrl } from "@/lib/utils/constants";
import type { TMDBMovie, TMDBTVShow } from "@/types/tmdb";

export default function ExplorePage() {
  const [trending, setTrending] = useState<(TMDBMovie | TMDBTVShow)[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    fetchTrending(activeTab);
  }, [activeTab]);

  async function fetchTrending(mediaType: string) {
    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/trending?mediaType=${mediaType}&timeWindow=week`
      );
      if (res.ok) {
        const data = await res.json();
        setTrending(data.results);
      }
    } catch {
      // Handle error silently
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold">Explore</h1>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="movie">Movies</TabsTrigger>
            <TabsTrigger value="tv">TV Shows</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {trending.map((item) => {
                  const title = "title" in item ? item.title : (item as TMDBTVShow).name;
                  const isMovie = "title" in item;
                  const mediaType = isMovie ? "movie" : "tv";

                  return (
                    <Link
                      key={item.id}
                      href={`/title/${mediaType}-${item.id}`}
                    >
                      <Card className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
                        <div className="relative aspect-[2/3]">
                          <Image
                            src={getTMDBImageUrl(item.poster_path, "w342")}
                            alt={title}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                            <Badge variant="secondary" className="text-xs">
                              {item.vote_average.toFixed(1)}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-3">
                          <p className="font-medium text-sm line-clamp-1">
                            {title}
                          </p>
                          <p className="text-xs text-muted-foreground capitalize">
                            {mediaType}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
