"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingBadgeProps {
  type: "imdb" | "rt" | "tmdb" | "metascore";
  value: string | null;
  className?: string;
}

export function RatingBadge({ type, value, className }: RatingBadgeProps) {
  if (!value) return null;

  const config = getRatingConfig(type);

  return (
    <div
      className={cn(
        "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold",
        config.bgColor,
        className
      )}
    >
      {config.icon}
      <span>{value}</span>
    </div>
  );
}

function getRatingConfig(type: RatingBadgeProps["type"]) {
  switch (type) {
    case "imdb":
      return {
        bgColor: "bg-yellow-500/20 text-yellow-700",
        icon: <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />,
      };
    case "rt":
      return {
        bgColor: "bg-red-500/20 text-red-700",
        icon: <span className="text-base leading-none">🍅</span>,
      };
    case "tmdb":
      return {
        bgColor: "bg-emerald-500/20 text-emerald-700",
        icon: <Star className="h-4 w-4 fill-emerald-500 text-emerald-500" />,
      };
    case "metascore":
      return {
        bgColor: "bg-blue-500/20 text-blue-700",
        icon: <span className="text-xs font-bold">MC</span>,
      };
  }
}
