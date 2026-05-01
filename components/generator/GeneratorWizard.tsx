"use client";

import { useState, Suspense, memo } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { DesignInputs } from "@/types/form";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { GeneratedDesign } from "@/types/design";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { toast } from "sonner";

// Lazy load heavy components
const StepPlotDetails = dynamic(() => import("@/components/generator/StepPlotDetails").then(m => ({ default: m.StepPlotDetails })), {
  loading: () => <div className="h-48 bg-slate-800 rounded animate-pulse" />
});

const StepDesignPrefs = dynamic(() => import("@/components/generator/StepDesignPrefs").then(m => ({ default: m.StepDesignPrefs })), {
  loading: () => <div className="h-48 bg-slate-800 rounded animate-pulse" />
});

const StepRoomReqs = dynamic(() => import("@/components/generator/StepRoomReqs").then(m => ({ default: m.StepRoomReqs })), {
  loading: () => <div className="h-48 bg-slate-800 rounded animate-pulse" />
});

const StepReviewGenerate = dynamic(() => import("@/components/generator/StepReviewGenerate").then(m => ({ default: m.StepReviewGenerate })), {
  loading: () => <div className="h-48 bg-slate-800 rounded animate-pulse" />
});

const GenerationLoader = dynamic(() => import("@/components/generator/GenerationLoader").then(m => ({ default: m.GenerationLoader })));

const ResultsPanel = dynamic(() => import("@/components/generator/ResultsPanel").then(m => ({ default: m.ResultsPanel })));

const initial: DesignInputs = {
  plotLength: 30,
  plotWidth: 40,
  plotUnit: "ft",
  bedrooms: 3,
  bathrooms: 3,
  floors: "1",
  budgetTier: "standard",
  facing: "North",
  style: "Contemporary Pakistani",
  specialRooms: [],
  specialNotes: "",
  outputType: "both",
  styleIntensity: 50
};

const stepLabels = ["Plot Details", "Design Preferences", "Room Requirements", "Review & Generate"];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 100 : -100,
    opacity: 0
  })
};

function GeneratorWizardContent() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(0);
  const [inputs, setInputs] = useState<DesignInputs>(initial);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedDesign | null>(null);

  const changeStep = (newStep: number) => {
    setDirection(newStep > step ? 1 : -1);
    setStep(newStep);
  };

  const updateInputs = (updates: Partial<DesignInputs>) => {
    setInputs((prev) => ({ ...prev, ...updates }));
  };

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs)
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
      toast.success("Your Naksha has been generated!");
    } catch (error) {
      toast.error((error as Error).message || "Generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setStep(1);
    setDirection(0);
  };

  if (result) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Your Generated Naksha</h2>
          <Button variant="ghost" onClick={reset} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Start Over
          </Button>
        </div>
        <Suspense fallback={<div className="h-96 bg-slate-800 rounded animate-pulse" />}>
          <ResultsPanel result={result} inputs={inputs} onRegenerate={generate} />
        </Suspense>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-textSecondary">
          <span>
            Step {step} of 4: {stepLabels[step - 1]}
          </span>
          <span>{step * 25}%</span>
        </div>
        <ProgressBar value={step * 25} />
      </div>

      <div className="relative min-h-[400px] overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Suspense fallback={<div className="h-48 bg-slate-800 rounded animate-pulse" />}>
              {step === 1 && <StepPlotDetails inputs={inputs} onChange={updateInputs} />}
              {step === 2 && <StepDesignPrefs inputs={inputs} onChange={updateInputs} />}
              {step === 3 && <StepRoomReqs inputs={inputs} onChange={updateInputs} />}
              {step === 4 && <StepReviewGenerate inputs={inputs} onGenerate={generate} />}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </div>

      {loading && (
        <Suspense fallback={null}>
          <GenerationLoader />
        </Suspense>
      )}

      <div className="flex justify-between pt-4">
        <Button
          variant="ghost"
          disabled={step === 1 || loading}
          onClick={() => changeStep(step - 1)}
          className="gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>

        {step < 4 && (
          <Button onClick={() => changeStep(step + 1)} className="gap-2" disabled={loading}>
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

// Memoize to prevent unnecessary re-renders
export const GeneratorWizard = memo(GeneratorWizardContent);
