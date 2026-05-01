import type { Metadata } from "next";
import { generatePageMetadata, generateBreadcrumbSchema, generateImageSchema } from "@/lib/seo";

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = params;
  // In a real app, you'd fetch design data from the API
  // For now, we'll use default metadata
  const title = "Design - " + slug.replace(/-/g, " ");
  const description = `Explore this AI-generated floor plan and 3D render. Created with NakshaAI - the free floor plan generator for South Asian homes.`;

  return generatePageMetadata(title, description, `/design/${slug}`);
}

export default function DesignLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return children;
}
