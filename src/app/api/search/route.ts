import { NextRequest, NextResponse } from "next/server";
import { searchMulti } from "@/lib/api/tmdb";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q");
  const page = parseInt(searchParams.get("page") || "1");

  if (!query || query.length < 2) {
    return NextResponse.json(
      { error: "Query must be at least 2 characters" },
      { status: 400 }
    );
  }

  try {
    const data = await searchMulti(query, page);
    return NextResponse.json({
      results: data.results,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      page: data.page,
    });
  } catch (error) {
    console.error("Search GET error:", error);
    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}
