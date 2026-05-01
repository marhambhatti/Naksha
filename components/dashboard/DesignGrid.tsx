import { DesignCard } from "@/components/dashboard/DesignCard";

interface DesignGridProps {
  designs: Array<{
    slug: string;
    style: string;
    plotLength: number;
    plotWidth: number;
    plotUnit: string;
    createdAt?: string;
    renderUrl?: string;
    floorPlanUrl?: string;
  }>;
}

export function DesignGrid({ designs }: DesignGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {designs.map((design) => (
        <DesignCard key={design.slug} design={design} />
      ))}
    </div>
  );
}
