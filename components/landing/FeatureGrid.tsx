"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { FileSpreadsheet, Home, Compass, FileDown } from "lucide-react";

const features = [
  {
    icon: FileSpreadsheet,
    title: "AI-Powered 2D Plans",
    description: "Professional architectural blueprints with room dimensions, labels, and structural details"
  },
  {
    icon: Home,
    title: "Photorealistic 3D Renders",
    description: "Stunning exterior visualizations with South Asian landscaping and golden hour lighting"
  },
  {
    icon: Compass,
    title: "Vastu & Islamic Orientation",
    description: "Compass-based facing with Vastu recommendations and Qibla-aware positioning"
  },
  {
    icon: FileDown,
    title: "Instant PDF Download",
    description: "Complete design reports with both 2D and 3D views, ready to share with contractors"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function FeatureGrid() {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
    >
      {features.map((feature) => (
        <motion.div key={feature.title} variants={itemVariants}>
          <GlassCard className="h-full">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-terra/20">
              <feature.icon className="h-5 w-5 text-terra" />
            </div>
            <h3 className="mb-2 font-semibold">{feature.title}</h3>
            <p className="text-sm text-textSecondary">{feature.description}</p>
          </GlassCard>
        </motion.div>
      ))}
    </motion.section>
  );
}
