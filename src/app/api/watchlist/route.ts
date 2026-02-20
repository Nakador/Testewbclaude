import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db/client";
import { watchlistItems } from "@/lib/db/schema";
import { eq, and, desc, asc, sql } from "drizzle-orm";

const AddToWatchlistSchema = z.object({
  tmdbId: z.number(),
  mediaType: z.enum(["movie", "tv", "anime", "documentary", "short"]),
  title: z.string(),
  posterPath: z.string().nullable(),
  notes: z.string().optional(),
  listId: z.string().uuid().optional(),
});

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const mediaType = searchParams.get("mediaType");
  const isWatched = searchParams.get("isWatched");
  const sortBy = searchParams.get("sortBy") || "addedAt";
  const sortOrder = searchParams.get("sortOrder") || "desc";
  const search = searchParams.get("search");

  try {
    const conditions = [eq(watchlistItems.userId, session.user.id)];

    if (mediaType && mediaType !== "all") {
      conditions.push(
        eq(watchlistItems.mediaType, mediaType as "movie" | "tv" | "anime" | "documentary" | "short")
      );
    }

    if (isWatched !== null && isWatched !== undefined) {
      conditions.push(
        eq(watchlistItems.isWatched, isWatched === "true")
      );
    }

    const orderFn = sortOrder === "asc" ? asc : desc;
    const orderColumn = {
      addedAt: watchlistItems.addedAt,
      title: watchlistItems.title,
      rating: watchlistItems.userRating,
      priority: watchlistItems.priority,
    }[sortBy] || watchlistItems.addedAt;

    let items = await db
      .select()
      .from(watchlistItems)
      .where(and(...conditions))
      .orderBy(orderFn(orderColumn));

    if (search) {
      const searchLower = search.toLowerCase();
      items = items.filter((item) =>
        item.title.toLowerCase().includes(searchLower)
      );
    }

    // Calculate stats
    const total = items.length;
    const watched = items.filter((i) => i.isWatched).length;
    const unwatched = total - watched;
    const ratings = items
      .filter((i) => i.userRating !== null)
      .map((i) => i.userRating!);
    const averageRating =
      ratings.length > 0
        ? ratings.reduce((a, b) => a + b, 0) / ratings.length
        : null;

    return NextResponse.json({
      items,
      stats: {
        total,
        watched,
        unwatched,
        averageRating,
        genreBreakdown: {},
        estimatedWatchTime: 0,
      },
    });
  } catch (error) {
    console.error("Watchlist GET error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = AddToWatchlistSchema.parse(body);

    const [item] = await db
      .insert(watchlistItems)
      .values({
        userId: session.user.id,
        tmdbId: data.tmdbId,
        mediaType: data.mediaType,
        title: data.title,
        posterPath: data.posterPath,
        notes: data.notes,
        listId: data.listId,
      })
      .returning();

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Watchlist POST error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const tmdbId = searchParams.get("tmdbId");

  if (!tmdbId) {
    return NextResponse.json({ error: "tmdbId required" }, { status: 400 });
  }

  try {
    await db
      .delete(watchlistItems)
      .where(
        and(
          eq(watchlistItems.userId, session.user.id),
          eq(watchlistItems.tmdbId, parseInt(tmdbId))
        )
      );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Watchlist DELETE error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
