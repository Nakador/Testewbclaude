import { NextRequest, NextResponse } from "next/server";
import { enrichTitle } from "@/lib/randomizer/engine";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ tmdbId: string }> }
) {
  const { tmdbId: tmdbIdStr } = await params;

  // Parse tmdbId - can be "movie-123" or just "123"
  let tmdbId: number;
  let mediaType: "movie" | "tv" | "anime" = "movie";

  if (tmdbIdStr.includes("-")) {
    const [type, id] = tmdbIdStr.split("-");
    mediaType = type as "movie" | "tv" | "anime";
    tmdbId = parseInt(id);
  } else {
    tmdbId = parseInt(tmdbIdStr);
  }

  if (isNaN(tmdbId)) {
    return NextResponse.json(
      { error: "Invalid tmdbId" },
      { status: 400 }
    );
  }

  try {
    const title = await enrichTitle(tmdbId, mediaType);
    return NextResponse.json({ title });
  } catch (error) {
    console.error("Title GET error:", error);
    return NextResponse.json(
      { error: "Title not found" },
      { status: 404 }
    );
  }
}
