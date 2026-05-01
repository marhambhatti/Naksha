import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";

const SUPABASE_CONFIGURED =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

export async function POST(request: NextRequest) {
  const payload = await request.json();
  const slug = nanoid(10);

  if (!SUPABASE_CONFIGURED) {
    // Return mock response when Supabase is not configured
    return NextResponse.json({ slug, designId: nanoid(8) });
  }

  try {
    const { supabaseAdmin } = await import("@/lib/supabase");
    const { data, error } = await supabaseAdmin
      .from("designs")
      .insert({
        slug,
        title: payload.title ?? "My Naksha Design",
        plot_length: payload.plotLength,
        plot_width: payload.plotWidth,
        plot_unit: payload.plotUnit,
        bedrooms: payload.bedrooms,
        bathrooms: payload.bathrooms,
        floors: payload.floors,
        budget_tier: payload.budgetTier,
        facing: payload.facing,
        style: payload.style,
        special_rooms: payload.specialRooms,
        special_notes: payload.specialNotes,
        floor_plan_url: payload.floorPlanUrl,
        render_url: payload.renderUrl,
        floor_plan_prompt: payload.floorPlanPrompt,
        render_prompt: payload.renderPrompt,
        seed_2d: payload.seed2d,
        seed_3d: payload.seed3d
      })
      .select("id, slug")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ slug: data.slug, designId: data.id });
  } catch {
    return NextResponse.json({ slug, designId: nanoid(8) });
  }
}
