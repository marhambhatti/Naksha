import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata(
  "My Designs",
  "Manage and view all your generated floor plans and 3D renders. Download, share, or create new designs.",
  "/dashboard"
);

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return children;
}
