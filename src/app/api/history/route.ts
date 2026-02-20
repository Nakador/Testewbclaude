import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db/client";
import { randomizeHistory } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const history = await db
      .select()
      .from(randomizeHistory)
      .where(eq(randomizeHistory.userId, session.user.id))
      .orderBy(desc(randomizeHistory.createdAt))
      .limit(100);

    return NextResponse.json({ history });
  } catch (error) {
    console.error("History GET error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
