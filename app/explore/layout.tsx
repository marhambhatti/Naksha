import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata(
  "Explore Gallery",
  "Browse thousands of AI-generated floor plans and 3D renders created by the NakshaAI community. Get inspiration for your home design.",
  "/explore"
);

export default function ExploreLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return children;
}
