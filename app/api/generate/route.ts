import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { buildExteriorPrompt, buildFloorPlanPrompt } from "@/lib/prompt-builder";
import { generateWithRetry } from "@/lib/image-gen";
import { enforceGuestLimit } from "@/lib/rate-limiter";

const schema = z.object({
  plotLength: z.number().positive(),
  plotWidth: z.number().positive(),
  plotUnit: z.enum(["ft", "m"]),
  bedrooms: z.number().min(1).max(8),
  bathrooms: z.number().min(1).max(6),
  floors: z.enum(["1", "2", "3", "B+G", "B+G+1"]),
  budgetTier: z.enum(["economy", "standard", "premium", "luxury"]),
  facing: z.enum(["North", "South", "East", "West"]),
  style: z.string().min(2),
  specialRooms: z.array(z.string()),
  specialNotes: z.string(),
  outputType: z.enum(["2d", "3d", "both"]),
  styleIntensity: z.number().min(0).max(100)
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = schema.parse(body);
    enforceGuestLimit(request.ip ?? "127.0.0.1");

    const start = Date.now();
    const floorPlanPrompt = buildFloorPlanPrompt(data);
    const renderPrompt = buildExteriorPrompt(data);
    const seed2d = Math.floor(Math.random() * 1_000_000);
    const seed3d = Math.floor(Math.random() * 1_000_000);

    // Generate images with smaller sizes for faster response
    // 768x768 for floor plans, 768x576 for renders
    const [plan, render] = await Promise.all([
      data.outputType !== "3d" ? generateWithRetry(floorPlanPrompt, seed2d, 768, 768) : Promise.resolve(null),
      data.outputType !== "2d" ? generateWithRetry(renderPrompt, seed3d, 768, 576) : Promise.resolve(null)
    ]);

    // Log which API was used
    if (plan?.isMock || render?.isMock) {
      console.log("[API] Using fallback mock images");
    } else {
      console.log("[API] Successfully generated images via AI APIs");
    }

    const generationTimeMs = Date.now() - start;
    
    const response = NextResponse.json({
      floorPlanUrl: plan?.url,
      renderUrl: render?.url,
      floorPlanPrompt,
      renderPrompt,
      seed2d,
      seed3d,
      generationTimeMs,
      disclaimer: "For conceptual visualization only. Consult a licensed architect before construction.",
      isMock: plan?.isMock || render?.isMock || false
    });

    // Add cache headers - allow browser caching for 1 hour since it's user-specific
    response.headers.set("Cache-Control", "private, max-age=3600");
    response.headers.set("Content-Type", "application/json");

    return response;
  } catch (error) {
    console.error("[API] Generation failed:", error);
    const errorResponse = NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
    // Don't cache errors
    errorResponse.headers.set("Cache-Control", "no-cache, no-store");
    return errorResponse;
  }
}
