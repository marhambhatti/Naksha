"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { GeneratedDesign } from "@/types/design";
import { DesignInputs } from "@/types/form";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  Download,
  Save,
  Share2,
  RefreshCw,
  FileSpreadsheet,
  Home,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  ImageOff,
  ZoomIn,
  Info
} from "lucide-react";
import { toast } from "sonner";

interface ResultsPanelProps {
  result: GeneratedDesign;
  inputs: DesignInputs;
  onRegenerate: () => void;
}

export function ResultsPanel({ result, inputs, onRegenerate }: ResultsPanelProps) {
  const [saving, setSaving] = useState(false);
  const [showPrompts, setShowPrompts] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/designs/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...inputs, ...result })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      toast.success("Design saved to your dashboard!");
    } catch (error) {
      toast.error("Failed to save. Please sign in first.");
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async (url: string | undefined, filename: string) => {
    if (!url) return;
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      link.click();
      toast.success("Download started!");
    } catch {
      toast.error("Download failed. Try right-clicking the image.");
    }
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard!");
  };

  const shareOnWhatsApp = () => {
    const text = `Check out my home design on NakshaAI! ${inputs.plotLength}x${inputs.plotWidth} ${inputs.plotUnit} ${inputs.style} style.`;
    const url = `https://wa.me/?text=${encodeURIComponent(text + " " + window.location.href)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="space-y-6">
      {/* Mock Image Warning */}
      {result.isMock && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4"
        >
          <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-400" />
          <div>
            <p className="text-sm font-medium text-amber-400">Demo Mode</p>
            <p className="text-sm text-textSecondary">
              AI generation service is currently unavailable. Showing placeholder images instead.
            </p>
          </div>
        </motion.div>
      )}

      {/* Image Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* 2D Floor Plan */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="overflow-hidden p-0">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="h-4 w-4 text-terra" />
                <span className="text-sm font-medium">2D Floor Plan</span>
              </div>
              {result.floorPlanUrl && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDownload(result.floorPlanUrl, "naksha-floor-plan.png")}
                  className="h-8 gap-1 px-2 text-xs"
                >
                  <Download className="h-3 w-3" />
                  Download
                </Button>
              )}
            </div>
            <div className="p-4">
              {result.floorPlanUrl ? (
                <ImageDisplay src={result.floorPlanUrl} alt="2D floor plan" />
              ) : (
                <ImagePlaceholder label="2D Floor Plan" />
              )}
            </div>
          </GlassCard>
        </motion.div>

        {/* 3D Render */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="overflow-hidden p-0">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2">
              <div className="flex items-center gap-2">
                <Home className="h-4 w-4 text-gold" />
                <span className="text-sm font-medium">3D Exterior Render</span>
              </div>
              {result.renderUrl && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDownload(result.renderUrl, "naksha-3d-render.png")}
                  className="h-8 gap-1 px-2 text-xs"
                >
                  <Download className="h-3 w-3" />
                  Download
                </Button>
              )}
            </div>
            <div className="p-4">
              {result.renderUrl ? (
                <ImageDisplay src={result.renderUrl} alt="3D exterior render" />
              ) : (
                <ImagePlaceholder label="3D Exterior Render" />
              )}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap gap-3"
      >
        <Button onClick={handleSave} disabled={saving} className="gap-2">
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save to My Designs"}
        </Button>

        <Button variant="ghost" onClick={shareOnWhatsApp} className="gap-2">
          <Share2 className="h-4 w-4" />
          Share on WhatsApp
        </Button>

        <Button variant="ghost" onClick={handleShare} className="gap-2">
          <Share2 className="h-4 w-4" />
          Copy Link
        </Button>

        <Button variant="ghost" onClick={onRegenerate} className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Regenerate
        </Button>
      </motion.div>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-start gap-3 rounded-xl border border-gold/20 bg-gold/5 p-4"
      >
        <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" />
        <div>
          <p className="text-sm font-medium text-gold">Important Notice</p>
          <p className="text-sm text-textSecondary">{result.disclaimer}</p>
        </div>
      </motion.div>

      {/* Prompt Inspector */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <button
          onClick={() => setShowPrompts(!showPrompts)}
          className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm hover:bg-white/10"
        >
          <span>Prompt Inspector (Advanced)</span>
          {showPrompts ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {showPrompts && (
          <div className="mt-2 space-y-3 rounded-lg border border-white/10 bg-black/20 p-4">
            <div>
              <p className="mb-1 text-xs text-textSecondary">2D Floor Plan Prompt:</p>
              <code className="block max-h-32 overflow-auto rounded bg-black/40 p-2 text-xs font-mono text-textSecondary">
                {result.floorPlanPrompt}
              </code>
            </div>
            <div>
              <p className="mb-1 text-xs text-textSecondary">3D Render Prompt:</p>
              <code className="block max-h-32 overflow-auto rounded bg-black/40 p-2 text-xs font-mono text-textSecondary">
                {result.renderPrompt}
              </code>
            </div>
            <div className="flex gap-4 text-xs text-textSecondary">
              <span>Seeds: 2D={result.seed2d}, 3D={result.seed3d}</span>
              <span>Generated in {result.generationTimeMs}ms</span>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// Image Display Component with error handling
function ImageDisplay({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  if (error) {
    return (
      <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg border border-white/10 bg-white/5">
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
        className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg border border-white/10"
        onClick={() => setIsZoomed(true)}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
          onError={() => setError(true)}
          unoptimized={src.startsWith("http")}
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
    <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg border border-white/10 bg-white/5">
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
