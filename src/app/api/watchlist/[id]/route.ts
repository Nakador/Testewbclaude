import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db/client";
import { watchlistItems } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

const UpdateWatchlistSchema = z.object({
  notes: z.string().optional(),
  priority: z.number().optional(),
  isWatched: z.boolean().optional(),
  userRating: z.number().min(1).max(10).optional(),
  listId: z.string().uuid().nullable().optional(),
  reminderAt: z.string().datetime().nullable().optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await req.json();
    const data = UpdateWatchlistSchema.parse(body);

    const updateData: Record<string, unknown> = {};
    if (data.notes !== undefined) updateData.notes = data.notes;
    if (data.priority !== undefined) updateData.priority = data.priority;
    if (data.isWatched !== undefined) {
      updateData.isWatched = data.isWatched;
      updateData.watchedAt = data.isWatched ? new Date() : null;
    }
    if (data.userRating !== undefined) updateData.userRating = data.userRating;
    if (data.listId !== undefined) updateData.listId = data.listId;
    if (data.reminderAt !== undefined)
      updateData.reminderAt = data.reminderAt
        ? new Date(data.reminderAt)
        : null;

    const [updated] = await db
      .update(watchlistItems)
      .set(updateData)
      .where(
        and(
          eq(watchlistItems.id, id),
          eq(watchlistItems.userId, session.user.id)
        )
      )
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ item: updated });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Watchlist PATCH error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await db
      .delete(watchlistItems)
      .where(
        and(
          eq(watchlistItems.id, id),
          eq(watchlistItems.userId, session.user.id)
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
