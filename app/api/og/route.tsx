import { ImageResponse } from "@vercel/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  if (!slug) return new Response("Missing slug", { status: 400 });

  // Use mock data for OG images (Supabase not available in edge runtime without config)
  const style = searchParams.get("style") ?? "South Asian Home Design";
  const plotLength = searchParams.get("pl") ?? "30";
  const plotWidth = searchParams.get("pw") ?? "40";
  const plotUnit = searchParams.get("pu") ?? "ft";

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
        <div style={{ fontSize: 32, marginTop: 16 }}>{style}</div>
        <div style={{ marginTop: 12, fontSize: 24 }}>
          {plotLength}x{plotWidth} {plotUnit}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
