import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db/client";
import { groupRooms, groupMembers } from "@/lib/db/schema";

const CreateGroupSchema = z.object({
  name: z.string().min(1).max(100),
});

function generateRoomCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = CreateGroupSchema.parse(body);

    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24); // Room expires in 24 hours

    const [room] = await db
      .insert(groupRooms)
      .values({
        createdBy: session.user.id,
        name: data.name,
        code: generateRoomCode(),
        expiresAt,
      })
      .returning();

    // Add creator as member
    await db.insert(groupMembers).values({
      roomId: room.id,
      userId: session.user.id,
    });

    return NextResponse.json({ room }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Groups POST error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
