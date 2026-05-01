"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Sparkles, Shield, Download, Users } from "lucide-react";

const trustBadges = [
  { icon: Users, label: "10,000+ designs generated" },
  { icon: Sparkles, label: "Free forever" },
  { icon: Shield, label: "No signup required" }
];

export function Hero() {
  return (
    <section className="grid items-center gap-8 py-12 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight md:text-6xl">
          <span className="text-gold">नक्शा बनाओ।</span>{" "}
          <span className="text-terra">نقشہ بنائیں۔</span>
          <br />
          <span className="text-textPrimary">Build Your Dream.</span>
        </h1>
        <p className="max-w-xl text-lg text-textSecondary">
          AI-powered 2D floor plans and photorealistic 3D renders designed for South Asian homes. 
          From Lahore to Delhi, Karachi to Mumbai — create your perfect naksha in minutes.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link href="/generate">
            <Button className="px-8 py-4 text-base">Start Building Free</Button>
          </Link>
          <Link href="/explore">
            <Button variant="ghost" className="px-6 py-4">
              Explore Designs
            </Button>
          </Link>
        </div>

        <div className="flex flex-wrap gap-6 pt-4">
          {trustBadges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-2 text-sm text-textSecondary"
            >
              <badge.icon className="h-4 w-4 text-terra" />
              <span>{badge.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <GlassCard className="relative h-80 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-terra/10 via-transparent to-gold/10" />
          <div className="blueprint-grid absolute inset-0 opacity-30" />
          <div className="relative flex h-full flex-col items-center justify-center space-y-4 p-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-terra to-terra-light shadow-terra">
              <svg
                className="h-12 w-12 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-9a2 2 0 0 1 4 0v9" />
              </svg>
            </div>
            <p className="text-center text-lg font-medium">Your Dream Home Awaits</p>
            <p className="text-center text-sm text-textSecondary">
              Enter your plot details and let AI create your perfect floor plan
            </p>
            <div className="flex gap-2">
              <span className="rounded-full bg-gold/20 px-3 py-1 text-xs text-gold">2D Blueprints</span>
              <span className="rounded-full bg-terra/20 px-3 py-1 text-xs text-terra">3D Renders</span>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  );
}
