"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { DesignGrid } from "@/components/dashboard/DesignGrid";
import { UsageMeter } from "@/components/dashboard/UsageMeter";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Plus, Filter, LayoutGrid, List } from "lucide-react";

// Demo designs with architecture-related placeholder images
const sampleDesigns = [
  {
    slug: "contemporary-karachi-a1b2",
    style: "Contemporary Pakistani",
    plotLength: 30,
    plotWidth: 40,
    plotUnit: "ft" as const,
    createdAt: new Date().toISOString(),
    renderUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=200&fit=crop",
    floorPlanUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=200&fit=crop"
  },
  {
    slug: "modern-lahore-c3d4",
    style: "Modern Minimalist",
    plotLength: 25,
    plotWidth: 50,
    plotUnit: "ft" as const,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    renderUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=200&fit=crop",
    floorPlanUrl: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&h=200&fit=crop"
  },
  {
    slug: "haveli-islamabad-e5f6",
    style: "Traditional Haveli",
    plotLength: 40,
    plotWidth: 60,
    plotUnit: "ft" as const,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    renderUrl: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&h=200&fit=crop",
    floorPlanUrl: "https://images.unsplash.com/photo-1600573472591-ee6c563aaec3?w=400&h=200&fit=crop"
  }
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h1 className="text-3xl font-semibold">My Designs</h1>
          <p className="text-textSecondary">Manage and share your generated nakshas</p>
        </div>
        <Link href="/generate">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create New
          </Button>
        </Link>
      </motion.div>

      {/* Usage Stats */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <UsageMeter used={3} limit={10} />
      </motion.div>

      {/* Filters and View Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <select className="glass-input rounded-lg px-3 py-2 text-sm">
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="largest">Largest Plot</option>
          </select>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-1">
          <button className="rounded bg-white/10 p-2">
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button className="rounded p-2 text-textSecondary hover:text-textPrimary">
            <List className="h-4 w-4" />
          </button>
        </div>
      </motion.div>

      {/* Design Grid */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <DesignGrid designs={sampleDesigns} />
      </motion.div>

      {/* Empty State - shown when no designs */}
      {sampleDesigns.length === 0 && (
        <GlassCard className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-terra/20">
            <svg className="h-10 w-10 text-terra" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-9a2 2 0 0 1 4 0v9" />
            </svg>
          </div>
          <h3 className="mb-2 text-xl font-semibold">No designs yet</h3>
          <p className="mb-6 max-w-sm text-textSecondary">
            Start creating your dream home designs. Your first 10 generations are free!
          </p>
          <Link href="/generate">
            <Button>Generate Your First Naksha</Button>
          </Link>
        </GlassCard>
      )}
    </div>
  );
}
