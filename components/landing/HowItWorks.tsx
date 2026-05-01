"use client";

import { motion } from "framer-motion";
import { Ruler, Wand2, Share2 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Ruler,
    title: "Enter Plot Details",
    description: "Input your plot dimensions, facing direction, and room requirements using our intuitive form"
  },
  {
    number: "02",
    icon: Wand2,
    title: "AI Generates Your Naksha",
    description: "Our AI creates professional 2D blueprints and photorealistic 3D renders in under a minute"
  },
  {
    number: "03",
    icon: Share2,
    title: "Download & Share",
    description: "Get your complete design package — share with family, contractors, or on WhatsApp"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export function HowItWorks() {
  return (
    <section className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 text-center"
      >
        <h2 className="mb-3 text-3xl font-semibold">How It Works</h2>
        <p className="mx-auto max-w-xl text-textSecondary">
          From concept to visualization in three simple steps
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="relative grid gap-6 md:grid-cols-3"
      >
        {/* Connecting line for desktop */}
        <div className="absolute left-0 right-0 top-1/2 hidden h-0.5 -translate-y-1/2 bg-gradient-to-r from-transparent via-terra/30 to-transparent md:block" />

        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            variants={itemVariants}
            className="relative"
          >
            <div className="glass-card relative z-10 flex flex-col items-center p-6 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-terra to-terra-light shadow-lg">
                <step.icon className="h-6 w-6 text-white" />
              </div>
              <span className="mb-2 text-xs font-bold uppercase tracking-wider text-terra">
                Step {step.number}
              </span>
              <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-textSecondary">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
