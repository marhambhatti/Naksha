import { NextResponse } from "next/server";

const SUPABASE_CONFIGURED =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

// Fallback mock data
const mockDesign = {
  id: "1",
  slug: "demo-design",
  title: "Demo Design",
  plot_length: 30,
  plot_width: 40,
  plot_unit: "ft",
  bedrooms: 3,
  bathrooms: 3,
  floors: "1",
  budget_tier: "standard",
  facing: "North",
  style: "Contemporary Pakistani",
  special_rooms: [],
  view_count: 42,
  created_at: new Date().toISOString(),
  floor_plan_url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1024&h=1024&fit=crop",
  render_url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1024&h=768&fit=crop"
};

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  if (!SUPABASE_CONFIGURED) {
    // Return mock data when Supabase is not configured
    return NextResponse.json({ ...mockDesign, slug: params.slug });
  }

  try {
    const { supabaseAdmin } = await import("@/lib/supabase");
    const { data, error } = await supabaseAdmin.from("designs").select("*").eq("slug", params.slug).single();
    if (error) return NextResponse.json({ error: "Not found" }, { status: 404 });

    await supabaseAdmin
      .from("designs")
      .update({ view_count: (data.view_count ?? 0) + 1 })
      .eq("id", data.id);

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ ...mockDesign, slug: params.slug });
  }
}
