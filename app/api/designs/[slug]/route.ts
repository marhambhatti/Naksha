import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  const { data, error } = await supabaseAdmin.from("designs").select("*").eq("slug", params.slug).single();
  if (error) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await supabaseAdmin
    .from("designs")
    .update({ view_count: (data.view_count ?? 0) + 1 })
    .eq("id", data.id);

  return NextResponse.json(data);
}
