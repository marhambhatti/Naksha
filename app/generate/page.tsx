import type { Metadata } from "next";
import { GeneratorWizard } from "@/components/generator/GeneratorWizard";
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata(
  "Generate Floor Plan & 3D Renders",
  "Create professional 2D floor plans and photorealistic 3D renders for your South Asian home in minutes using AI.",
  "/generate"
);

export default function GeneratePage() {
  return (
    <section className="blueprint-grid rounded-2xl p-4 md:p-8">
      <h1 className="mb-4 text-2xl font-semibold">Generate Your Naksha</h1>
      <GeneratorWizard />
    </section>
  );
}
