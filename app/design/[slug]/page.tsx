"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ShareModal } from "@/components/ui/ShareModal";
import {
  Ruler,
  Compass,
  Building2,
  Wallet,
  BedDouble,
  Bath,
  Hash,
  Eye,
  Calendar,
  ArrowRight,
  Download,
  Heart,
  ImageOff,
  ZoomIn
} from "lucide-react";
import { toast } from "sonner";

// Design data interface
interface DesignData {
  id: string;
  slug: string;
  title: string;
  plot_length: number;
  plot_width: number;
  plot_unit: string;
  bedrooms: number;
  bathrooms: number;
  floors: string;
  budget_tier: string;
  facing: string;
  style: string;
  special_rooms: string[];
  view_count: number;
  created_at: string;
  floor_plan_url?: string;
  render_url?: string;
}

// Default mock data for demo
const defaultDesign: DesignData = {
  id: "1",
  slug: "demo-design",
  title: "Demo Design",
  plot_length: 30,
  plot_width: 40,
  plot_unit: "ft",
  bedrooms: 3,
  bathrooms: 3,
  floors: "1",
  budget_tier: "standard",
  facing: "North",
  style: "Contemporary Pakistani",
  special_rooms: [],
  view_count: 0,
  created_at: new Date().toISOString(),
  floor_plan_url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1024&h=1024&fit=crop",
  render_url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1024&h=768&fit=crop"
};

export default function DesignSharePage({ params }: { params: { slug: string } }) {
  const [activeTab, setActiveTab] = useState<"2d" | "3d">("3d");
  const [liked, setLiked] = useState(false);
  const [design, setDesign] = useState<DesignData>(defaultDesign);
  const [loading, setLoading] = useState(true);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(window.location.href);

    // Try to fetch design from API, fallback to mock data
    const fetchDesign = async () => {
      try {
        const res = await fetch(`/api/designs/${params.slug}`);
        if (res.ok) {
          const data = await res.json();
          setDesign(data);
        }
      } catch {
        // Use default mock data
        console.log("Using demo data - API unavailable");
      } finally {
        setLoading(false);
      }
    };

    fetchDesign();
  }, [params.slug]);

  const stats = [
    { icon: Eye, value: design.view_count?.toLocaleString() || "0", label: "Views" },
    { icon: Calendar, value: new Date(design.created_at).toLocaleDateString(), label: "Created" }
  ];

  const details = [
    { icon: Ruler, label: "Plot Size", value: `${design.plot_length} × ${design.plot_width} ${design.plot_unit}` },
    { icon: Compass, label: "Facing", value: design.facing },
    { icon: Building2, label: "Floors", value: design.floors },
    { icon: Wallet, label: "Budget", value: design.budget_tier?.charAt(0).toUpperCase() + design.budget_tier?.slice(1) },
    { icon: BedDouble, label: "Bedrooms", value: design.bedrooms },
    { icon: Bath, label: "Bathrooms", value: design.bathrooms },
    { icon: Hash, label: "Style", value: design.style }
  ];

  const currentImageUrl = activeTab === "3d" ? design.render_url : design.floor_plan_url;
  const currentImageLabel = activeTab === "3d" ? "3D Exterior Render" : "2D Floor Plan";

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-textSecondary">
        <Link href="/explore" className="hover:text-textPrimary">Explore</Link>
        <ArrowRight className="h-4 w-4" />
        <span className="text-textPrimary">{design.title}</span>
      </nav>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between"
      >
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-full bg-terra/20 px-3 py-1 text-sm text-terra">{design.style}</span>
            <span className="text-sm text-textSecondary">{design.plot_length} × {design.plot_width} {design.plot_unit}</span>
          </div>
          <h1 className="text-3xl font-semibold">{design.title}</h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 transition ${
              liked ? "border-red-400 bg-red-400/20 text-red-400" : "border-white/20 bg-white/5 text-textSecondary"
            }`}
          >
            <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
            {liked ? "Liked" : "Like"}
          </button>
          <ShareModal url={shareUrl} />
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Image Viewer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <GlassCard className="overflow-hidden p-0">
            {/* Tabs */}
            <div className="flex border-b border-white/10">
              <button
                onClick={() => setActiveTab("3d")}
                className={`flex-1 px-4 py-3 text-sm font-medium transition ${
                  activeTab === "3d" ? "border-b-2 border-terra text-terra" : "text-textSecondary hover:text-textPrimary"
                }`}
              >
                3D Exterior Render
              </button>
              <button
                onClick={() => setActiveTab("2d")}
                className={`flex-1 px-4 py-3 text-sm font-medium transition ${
                  activeTab === "2d" ? "border-b-2 border-terra text-terra" : "text-textSecondary hover:text-textPrimary"
                }`}
              >
                2D Floor Plan
              </button>
            </div>

            {/* Image Display */}
            <div className="relative aspect-video bg-gradient-to-br from-terra/5 to-gold/5">
              <div className="blueprint-grid absolute inset-0 opacity-30" />
              {currentImageUrl ? (
                <ImageDisplay src={currentImageUrl} alt={currentImageLabel} />
              ) : (
                <ImagePlaceholder label={currentImageLabel} />
              )}
            </div>
          </GlassCard>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {/* Stats */}
          <GlassCard className="flex justify-around py-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center gap-1 text-sm text-textSecondary">
                  <stat.icon className="h-4 w-4" />
                  {stat.label}
                </div>
                <p className="text-lg font-semibold">{stat.value}</p>
              </div>
            ))}
          </GlassCard>

          {/* Design Details */}
          <GlassCard className="space-y-3">
            <h3 className="font-semibold">Design Details</h3>
            <div className="grid gap-2">
              {details.map((detail) => (
                <div key={detail.label} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-2 text-sm text-textSecondary">
                    <detail.icon className="h-4 w-4" />
                    {detail.label}
                  </div>
                  <span className="font-medium">{detail.value}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Special Rooms */}
          {design.special_rooms && design.special_rooms.length > 0 && (
            <GlassCard>
              <h3 className="mb-3 font-semibold">Special Features</h3>
              <div className="flex flex-wrap gap-2">
                {design.special_rooms.map((room) => (
                  <span key={room} className="rounded-full bg-terra/20 px-3 py-1 text-xs text-terra">
                    {room}
                  </span>
                ))}
              </div>
            </GlassCard>
          )}

          {/* CTA */}
          <Link href="/generate">
            <Button className="w-full gap-2">
              <ArrowRight className="h-4 w-4" />
              Create Your Own Naksha
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Disclaimer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-xs text-textSecondary"
      >
        For conceptual visualization only. Consult a licensed architect before construction.
      </motion.p>
    </div>
  );
}

// Image Display Component with error handling
function ImageDisplay({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  if (error) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center">
        <ImageOff className="mb-2 h-12 w-12 text-textSecondary" />
        <p className="text-sm text-textSecondary">Failed to load image</p>
        <button
          onClick={() => setError(false)}
          className="mt-2 text-xs text-terra hover:underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      <div
        className="group relative aspect-video cursor-pointer overflow-hidden"
        onClick={() => setIsZoomed(true)}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 66vw"
          onError={() => setError(true)}
          unoptimized={src.startsWith("http")}
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/30">
          <ZoomIn className="h-8 w-8 text-white opacity-0 transition group-hover:opacity-100" />
        </div>
      </div>

      {/* Zoom Modal */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setIsZoomed(false)}
        >
          <button className="absolute right-4 top-4 text-white">✕</button>
          <img
            src={src}
            alt={alt}
            className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

// Image Placeholder Component
function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="flex aspect-video flex-col items-center justify-center">
      <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-terra/20">
        <svg className="h-8 w-8 text-terra" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-9a2 2 0 0 1 4 0v9" />
        </svg>
      </div>
      <p className="text-sm font-medium text-textSecondary">{label}</p>
      <p className="text-xs text-textSecondary">Image not available</p>
    </div>
  );
}
