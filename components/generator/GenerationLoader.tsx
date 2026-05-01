"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const tips = [
  "Calculating room proportions...",
  "Placing load-bearing walls...",
  "Adding Vastu compliant orientation...",
  "Optimizing natural lighting...",
  "Rendering 3D exterior details...",
  "Applying architectural style..."
];

export function GenerationLoader() {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tipTimer = setInterval(() => setIndex((v) => (v + 1) % tips.length), 2000);
    const progressTimer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 0;
        return p + 2;
      });
    }, 100);

    return () => {
      clearInterval(tipTimer);
      clearInterval(progressTimer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card overflow-hidden p-8 text-center"
    >
      {/* Animated Blueprint SVG */}
      <div className="mx-auto mb-6 h-32 w-32">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {/* Blueprint grid background */}
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(196, 112, 79, 0.3)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />

          {/* Animated house outline */}
          <motion.path
            d="M20 80 L20 40 L50 20 L80 40 L80 80 L65 80 L65 55 L35 55 L35 80 Z"
            fill="none"
            stroke="#C4704F"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Animated interior walls */}
          <motion.path
            d="M35 55 L35 40 M50 55 L50 40 M65 55 L65 40"
            fill="none"
            stroke="#E8956D"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />

          {/* North arrow */}
          <motion.g
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "85px 25px" }}
          >
            <circle cx="85" cy="25" r="8" fill="none" stroke="#D4AF37" strokeWidth="1" />
            <path d="M85 20 L85 30 M82 23 L85 20 L88 23" fill="none" stroke="#D4AF37" strokeWidth="1" />
          </motion.g>
        </svg>
      </div>

      <h3 className="mb-2 text-lg font-semibold">Generating your Naksha...</h3>

      {/* Progress bar */}
      <div className="mx-auto mb-4 h-1 w-48 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-terra to-gold"
          style={{ width: `${progress}%` }}
        />
      </div>

      <motion.p
        key={index}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="text-sm text-textSecondary"
      >
        {tips[index]}
      </motion.p>
    </motion.div>
  );
}
