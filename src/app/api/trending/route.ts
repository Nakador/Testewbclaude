import { NextRequest, NextResponse } from "next/server";
import { getTrending } from "@/lib/api/tmdb";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mediaType =
    (searchParams.get("mediaType") as "movie" | "tv" | "all") || "all";
  const timeWindow =
    (searchParams.get("timeWindow") as "day" | "week") || "week";

  try {
    const data = await getTrending(mediaType, timeWindow);
    return NextResponse.json({ results: data.results });
  } catch (error) {
    console.error("Trending GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch trending data" },
      { status: 500 }
    );
  }
}
