"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ZoomOut, Download } from "lucide-react";
import { Button } from "./Button";

interface ImageLightboxProps {
  src: string;
  alt: string;
}

export function ImageLightbox({ src, alt }: ImageLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scale, setScale] = useState(1);

  const handleZoomIn = () => setScale((s) => Math.min(s + 0.5, 3));
  const handleZoomOut = () => setScale((s) => Math.max(s - 0.5, 0.5));

  const handleDownload = async () => {
    try {
      const res = await fetch(src);
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `naksha-${alt.replace(/\s+/g, "-").toLowerCase()}.png`;
      link.click();
    } catch {
      window.open(src, "_blank");
    }
  };

  return (
    <>
      {/* Thumbnail */}
      <div
        className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border border-white/10"
        onClick={() => setIsOpen(true)}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/30">
          <ZoomIn className="h-8 w-8 text-white opacity-0 transition group-hover:opacity-100" />
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            {/* Close button */}
            <button
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>

            {/* Controls */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/10 p-2 backdrop-blur-sm">
              <button
                onClick={(e) => { e.stopPropagation(); handleZoomOut(); }}
                className="rounded-full p-2 text-white transition hover:bg-white/20"
                disabled={scale <= 0.5}
              >
                <ZoomOut className="h-5 w-5" />
              </button>
              <span className="px-2 text-sm text-white">{Math.round(scale * 100)}%</span>
              <button
                onClick={(e) => { e.stopPropagation(); handleZoomIn(); }}
                className="rounded-full p-2 text-white transition hover:bg-white/20"
                disabled={scale >= 3}
              >
                <ZoomIn className="h-5 w-5" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleDownload(); }}
                className="rounded-full p-2 text-white transition hover:bg-white/20"
              >
                <Download className="h-5 w-5" />
              </button>
            </div>

            {/* Zoomable Image */}
            <motion.div
              className="relative max-h-[90vh] max-w-[90vw]"
              style={{ scale }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={src}
                alt={alt}
                width={1024}
                height={768}
                className="h-auto max-h-[90vh] w-auto max-w-[90vw] rounded-lg object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
