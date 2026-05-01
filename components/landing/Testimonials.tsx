"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed K.",
    location: "Lahore, Pakistan",
    quote: "Saved us weeks of back-and-forth with architects. The Vastu-compliant facing feature was exactly what my parents wanted.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    location: "Delhi, India",
    quote: "Generated 5 different styles for our 40x60 plot in minutes. The 3D renders helped us visualize the haveli-style design perfectly.",
    rating: 5
  },
 {
    name: "Farhan R.",
    location: "Karachi, Pakistan",
    quote: "As a contractor, I use this to show clients quick mockups. The PDF download feature makes sharing designs incredibly easy.",
    rating: 5
  },
  {
    name: "Anita Patel",
    location: "Mumbai, India",
    quote: "Finally, a design tool that understands South Asian needs! The prayer room option and proper kitchen placement made all the difference.",
    rating: 5
  },
  {
    name: "Hassan M.",
    location: "Islamabad, Pakistan",
    quote: "Created our dream home design without hiring an expensive architect for initial concepts. Highly recommend!",
    rating: 5
  },
  {
    name: "Rajesh K.",
    location: "Bangalore, India",
    quote: "The Qibla direction feature is brilliant. Our new home design respects both modern aesthetics and religious requirements.",
    rating: 5
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function Testimonials() {
  return (
    <section className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 text-center"
      >
        <h2 className="mb-3 text-3xl font-semibold">Loved by Families</h2>
        <p className="mx-auto max-w-xl text-textSecondary">
          Join thousands of homeowners across South Asia who have designed their dream homes
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {testimonials.map((testimonial) => (
          <motion.div key={testimonial.name} variants={itemVariants}>
            <GlassCard className="h-full">
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <div className="mb-4">
                <Quote className="h-6 w-6 text-terra/40" />
              </div>
              <p className="mb-4 text-sm leading-relaxed text-textSecondary">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-white/10 pt-4">
                <p className="font-medium text-textPrimary">{testimonial.name}</p>
                <p className="text-xs text-textSecondary">{testimonial.location}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
