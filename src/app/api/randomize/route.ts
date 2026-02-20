import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { randomize } from "@/lib/randomizer/engine";
import type { WizardAnswers } from "@/types/wizard";

const RandomizeSchema = z.object({
  mediaType: z.enum(["movie", "tv", "anime", "documentary", "short", "any"]),
  genres: z.array(z.string()).max(3).default([]),
  mood: z
    .enum([
      "feel-good",
      "dark-gritty",
      "mind-bending",
      "edge-of-seat",
      "cozy-warm",
      "laugh-out-loud",
      "emotional-journey",
      "nostalgic",
    ])
    .nullable()
    .default(null),
  era: z.enum(["classic", "retro", "modern", "recent", "any"]).default("any"),
  yearRange: z
    .object({ min: z.number(), max: z.number() })
    .default({ min: 1900, max: new Date().getFullYear() }),
  duration: z
    .enum(["quick", "standard", "epic", "binge", "any"])
    .default("any"),
  minRating: z.number().min(0).max(10).default(5),
  languages: z.array(z.string()).default(["any"]),
  platforms: z.array(z.string()).default(["all"]),
  excludeIds: z.array(z.number()).default([]),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = RandomizeSchema.parse(body);

    const answers: WizardAnswers = {
      mediaType: parsed.mediaType,
      genres: parsed.genres,
      mood: parsed.mood,
      era: parsed.era,
      yearRange: parsed.yearRange,
      duration: parsed.duration,
      minRating: parsed.minRating,
      languages: parsed.languages as WizardAnswers["languages"],
      platforms: parsed.platforms as WizardAnswers["platforms"],
    };

    const result = await randomize(answers, parsed.excludeIds);

    if (!result) {
      return NextResponse.json(
        { error: "No titles found matching your criteria. Try adjusting your filters." },
        { status: 404 }
      );
    }

    return NextResponse.json({ result });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Randomize error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
