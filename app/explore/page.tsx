"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Search, Filter, TrendingUp, Heart, Eye } from "lucide-react";

const styles = [
  "All Styles",
  "Contemporary Pakistani",
  "Modern Minimalist",
  "Traditional Haveli",
  "Islamic Geometric",
  "Colonial Revival",
  "Mediterranean"
];

const sampleDesigns = [
  {
    slug: "elegant-haveli-9x8a2",
    style: "Traditional Haveli",
    plotSize: "40 × 60 ft",
    views: 1243,
    likes: 89,
    trending: true,
    imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&h=200&fit=crop"
  },
  {
    slug: "modern-villa-karachi",
    style: "Modern Minimalist",
    plotSize: "30 × 50 ft",
    views: 892,
    likes: 67,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=200&fit=crop"
  },
  {
    slug: "islamic-geometric-lahore",
    style: "Islamic Geometric",
    plotSize: "35 × 45 ft",
    views: 756,
    likes: 54,
    trending: true,
    imageUrl: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&h=200&fit=crop"
  },
  {
    slug: "colonial-bangalore",
    style: "Colonial Revival",
    plotSize: "50 × 80 ft",
    views: 623,
    likes: 45,
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=200&fit=crop"
  },
  {
    slug: "mediterranean-mumbai",
    style: "Mediterranean",
    plotSize: "25 × 40 ft",
    views: 534,
    likes: 38,
    imageUrl: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&h=200&fit=crop"
  },
  {
    slug: "contemporary-islamabad",
    style: "Contemporary Pakistani",
    plotSize: "45 × 65 ft",
    views: 987,
    likes: 72,
    trending: true,
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=200&fit=crop"
  }
];

export default function ExplorePage() {
  const [selectedStyle, setSelectedStyle] = useState("All Styles");
  const [searchQuery, setSearchQuery] = useState("");

  // Get trending designs
  const trendingDesigns = sampleDesigns.filter((d) => d.trending);

  // Get non-trending designs for main grid (to avoid duplicates)
  const nonTrendingDesigns = sampleDesigns.filter((d) => !d.trending);

  // Apply filters to non-trending designs
  const filteredDesigns = nonTrendingDesigns.filter((design) => {
    const matchesStyle = selectedStyle === "All Styles" || design.style === selectedStyle;
    const matchesSearch = design.style.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          design.plotSize.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStyle && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="mb-2 text-3xl font-semibold">Explore Community Designs</h1>
        <p className="text-textSecondary">
          Get inspired by designs from homeowners across South Asia
        </p>
      </motion.div>

      {/* Trending Section */}
      {trendingDesigns.length > 0 && (
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-terra" />
            <h2 className="text-xl font-semibold">Trending Now</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {trendingDesigns.map((design) => (
              <DesignCard key={design.slug} design={design} />
            ))}
          </div>
        </motion.section>
      )}

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-textSecondary" />
          <input
            type="text"
            placeholder="Search by style, plot size, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glass-input w-full rounded-xl py-3 pl-12 pr-4"
          />
        </div>

        {/* Style Filter */}
        <div className="flex flex-wrap gap-2">
          {styles.map((style) => (
            <button
              key={style}
              onClick={() => setSelectedStyle(style)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                selectedStyle === style
                  ? "border-terra bg-terra/20 text-terra"
                  : "border-white/20 bg-white/5 text-textSecondary hover:bg-white/10"
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </motion.div>

      {/* All Designs Grid */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <h2 className="mb-4 text-xl font-semibold">
          {selectedStyle === "All Styles" ? "All Designs" : `${selectedStyle} Designs`}
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDesigns.map((design, index) => (
            <motion.div
              key={design.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <DesignCard design={design} />
            </motion.div>
          ))}
        </div>

        {filteredDesigns.length === 0 && (
          <GlassCard className="py-16 text-center">
            <p className="text-textSecondary">No designs found matching your criteria.</p>
            <button
              onClick={() => { setSelectedStyle("All Styles"); setSearchQuery(""); }}
              className="mt-4 text-terra hover:underline"
            >
              Clear filters
            </button>
          </GlassCard>
        )}
      </motion.div>
    </div>
  );
}

// Design Card Component
function DesignCard({ design }: { design: typeof sampleDesigns[0] }) {
  return (
    <Link href={`/design/${design.slug}`}>
      <GlassCard className="group cursor-pointer overflow-hidden p-0 transition hover:border-terra/50">
        {/* Thumbnail */}
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-terra/10 to-gold/10">
          {/* Actual House Image */}
          <Image
            src={design.imageUrl}
            alt={`${design.style} house design`}
            fill
            className="object-cover transition duration-300 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
            unoptimized
          />

          {/* Overlay gradient for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Trending Badge */}
          {design.trending && (
            <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-terra px-2 py-1 text-xs font-medium text-white">
              <TrendingUp className="h-3 w-3" />
              Trending
            </div>
          )}

          {/* Stats Overlay */}
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3 text-xs text-white/80">
              <span className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {design.views.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="h-3 w-3" />
                {design.likes}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded-full bg-terra/20 px-2 py-0.5 text-xs text-terra">{design.style}</span>
          </div>
          <p className="font-medium">{design.plotSize}</p>
          <p className="text-xs text-textSecondary">Click to view full design</p>
        </div>
      </GlassCard>
    </Link>
  );
}
