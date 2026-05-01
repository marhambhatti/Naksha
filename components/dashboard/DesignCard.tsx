"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ExternalLink, Download, Share2, Trash2 } from "lucide-react";

interface DesignCardProps {
  design: {
    slug: string;
    style: string;
    plotLength: number;
    plotWidth: number;
    plotUnit: string;
    createdAt?: string;
    renderUrl?: string;
    floorPlanUrl?: string;
  };
  onDelete?: () => void;
}

export function DesignCard({ design, onDelete }: DesignCardProps) {
  const formattedDate = design.createdAt
    ? new Date(design.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    : "Recently";

  // Use render URL or floor plan URL, or generate a placeholder based on slug
  const imageUrl = design.renderUrl || design.floorPlanUrl || `https://picsum.photos/seed/${design.slug}/400/200`;

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <GlassCard className="group relative overflow-hidden p-0">
        {/* Thumbnail with actual image */}
        <div className="relative h-40 overflow-hidden bg-gradient-to-br from-terra/20 to-gold/20">
          <div className="blueprint-grid absolute inset-0 opacity-30" />

          {/* Actual Image */}
          <Image
            src={imageUrl}
            alt={`${design.style} design`}
            fill
            className="object-cover transition duration-300 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
            unoptimized={imageUrl.startsWith("http")}
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Hover overlay with actions */}
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
            <Link href={`/design/${design.slug}`}>
              <Button size="sm" className="gap-1">
                <ExternalLink className="h-3 w-3" />
                View
              </Button>
            </Link>
            <Button size="sm" variant="ghost" className="gap-1">
              <Download className="h-3 w-3" />
            </Button>
            {onDelete && (
              <Button size="sm" variant="ghost" onClick={onDelete} className="gap-1 text-red-400 hover:text-red-300">
                <Trash2 className="h-3 w-3" />
              </Button>
            )}
          </div>
        </div>

        {/* Card content */}
        <div className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded-full bg-terra/20 px-2 py-0.5 text-xs text-terra">{design.style}</span>
            <span className="text-xs text-textSecondary">{formattedDate}</span>
          </div>
          <p className="font-medium">
            {design.plotLength} × {design.plotWidth} {design.plotUnit}
          </p>
          <p className="text-xs text-textSecondary">
            {Math.round(design.plotLength * design.plotWidth).toLocaleString()} sq {design.plotUnit}
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
}
