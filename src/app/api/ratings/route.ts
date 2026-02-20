import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db/client";
import { ratingsReviews } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

const RatingSchema = z.object({
  tmdbId: z.number(),
  mediaType: z.enum(["movie", "tv", "anime", "documentary", "short"]),
  rating: z.number().min(1).max(10),
  review: z.string().max(1000).optional(),
});

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = RatingSchema.parse(body);

    // Upsert: update if exists, insert if not
    const existing = await db
      .select()
      .from(ratingsReviews)
      .where(
        and(
          eq(ratingsReviews.userId, session.user.id),
          eq(ratingsReviews.tmdbId, data.tmdbId)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      const [updated] = await db
        .update(ratingsReviews)
        .set({
          rating: data.rating,
          review: data.review,
          updatedAt: new Date(),
        })
        .where(eq(ratingsReviews.id, existing[0].id))
        .returning();

      return NextResponse.json({ rating: updated });
    }

    const [rating] = await db
      .insert(ratingsReviews)
      .values({
        userId: session.user.id,
        tmdbId: data.tmdbId,
        mediaType: data.mediaType,
        rating: data.rating,
        review: data.review,
      })
      .returning();

    return NextResponse.json({ rating }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Ratings POST error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
