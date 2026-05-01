"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

const styles = [
  {
    name: "Modern Minimalist",
    description: "Clean lines, open spaces",
    color: "from-slate-600 to-slate-800"
  },
  {
    name: "Contemporary Pakistani",
    description: "Flat roofs, jali screens",
    color: "from-amber-600 to-orange-800"
  },
  {
    name: "Traditional Haveli",
    description: "Courtyards, ornate details",
    color: "from-rose-600 to-red-900"
  },
  {
    name: "Islamic Geometric",
    description: "Mashrabiya, arches",
    color: "from-teal-600 to-cyan-800"
  },
  {
    name: "Colonial Revival",
    description: "Columns, verandahs",
    color: "from-stone-600 to-stone-800"
  },
  {
    name: "Mediterranean",
    description: "Terracotta, stucco",
    color: "from-orange-500 to-red-700"
  }
];

export function StyleShowcase() {
  return (
    <section className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <h2 className="mb-3 text-3xl font-semibold">Architectural Styles</h2>
        <p className="text-textSecondary">
          From modern minimalism to traditional havelis — find your perfect aesthetic
        </p>
      </motion.div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {styles.map((style, index) => (
          <motion.div
            key={style.name}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="min-w-[240px] flex-shrink-0"
          >
            <GlassCard className="group h-full cursor-pointer overflow-hidden p-0">
              <div className={`h-32 bg-gradient-to-br ${style.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="p-4">
                <h3 className="mb-1 font-semibold group-hover:text-terra transition-colors">
                  {style.name}
                </h3>
                <p className="text-sm text-textSecondary">{style.description}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
