"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Is NakshaAI free to use?",
    answer:
      "Yes! You can generate up to 10 designs per day completely free. No credit card required. For unlimited generations and Pro features like watermark-free downloads, we offer affordable monthly plans."
  },
  {
    question: "How accurate are the AI-generated designs?",
    answer:
      "Our AI creates professional-quality visualizations based on your specifications. While highly accurate for conceptual visualization, we always recommend consulting a licensed architect before construction. The designs serve as excellent starting points for discussion with professionals."
  },
  {
    question: "Can I use these designs for actual construction?",
    answer:
      "The designs are for conceptual visualization only. While they provide an excellent foundation and accurate room proportions, you should always work with a licensed architect and structural engineer for actual construction. Our designs help you communicate your vision to professionals."
  },
  {
    question: "Which cities and countries are supported?",
    answer:
      "NakshaAI works for any location! Our architectural styles are optimized for South Asian preferences (Pakistan, India, Bangladesh, Nepal, Sri Lanka), but you can use it anywhere in the world. The designs respect regional considerations like Vastu and Qibla orientation."
  },
  {
    question: "What file formats can I download?",
    answer:
      "You can download your designs as high-resolution PNG images. Pro users also get PDF reports containing both 2D and 3D views along with design specifications — perfect for sharing with contractors and family."
  },
  {
    question: "How does the Vastu and Qibla feature work?",
    answer:
      "When selecting your plot's facing direction, we provide Vastu recommendations for Indian users (optimal room placements) and Qibla-aware notes for Pakistani users (prayer direction consideration). This helps ensure your design respects cultural and religious preferences."
  }
];

function FAQItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between py-4 text-left transition-colors hover:text-terra"
      >
        <span className="font-medium pr-4">{question}</span>
        <ChevronDown
          className={`h-5 w-5 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm leading-relaxed text-textSecondary">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 text-center"
      >
        <div className="mb-3 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terra/20">
            <HelpCircle className="h-6 w-6 text-terra" />
          </div>
        </div>
        <h2 className="mb-3 text-3xl font-semibold">Frequently Asked Questions</h2>
        <p className="mx-auto max-w-xl text-textSecondary">
          Everything you need to know about designing your dream home
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <GlassCard className="p-6">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </GlassCard>
      </motion.div>
    </section>
  );
}
