import { ImageResponse } from "@vercel/og";
import { supabaseAdmin } from "@/lib/supabase";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  if (!slug) return new Response("Missing slug", { status: 400 });

  const { data } = await supabaseAdmin
    .from("designs")
    .select("style, plot_length, plot_width, plot_unit")
    .eq("slug", slug)
    .single();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0E1117",
          color: "#F0EDE6",
          padding: 48
        }}
      >
        <div style={{ fontSize: 52 }}>NakshaAI</div>
        <div style={{ fontSize: 32, marginTop: 16 }}>{data?.style ?? "South Asian Home Design"}</div>
        <div style={{ marginTop: 12, fontSize: 24 }}>
          {data?.plot_length}x{data?.plot_width} {data?.plot_unit}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
