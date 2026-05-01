"use client";

import { DesignInputs } from "@/types/form";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Wand2, Ruler, Compass, Building2, Wallet, BedDouble, Bath, Hash } from "lucide-react";

interface StepReviewGenerateProps {
  inputs: DesignInputs;
  onGenerate: () => void;
}

export function StepReviewGenerate({ inputs, onGenerate }: StepReviewGenerateProps) {
  const summaryItems = [
    { icon: Ruler, label: "Plot Size", value: `${inputs.plotLength} × ${inputs.plotWidth} ${inputs.plotUnit}` },
    { icon: Compass, label: "Facing", value: inputs.facing },
    { icon: Building2, label: "Floors", value: inputs.floors },
    { icon: Wallet, label: "Budget", value: inputs.budgetTier.charAt(0).toUpperCase() + inputs.budgetTier.slice(1) },
    { icon: BedDouble, label: "Bedrooms", value: inputs.bedrooms },
    { icon: Bath, label: "Bathrooms", value: inputs.bathrooms },
    { icon: Hash, label: "Style", value: inputs.style }
  ];

  return (
    <div className="glass-card space-y-6 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/20">
          <Wand2 className="h-5 w-5 text-gold" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Review & Generate</h3>
          <p className="text-sm text-textSecondary">Verify your selections before generating</p>
        </div>
      </div>

      {/* Summary Grid */}
      <div className="grid gap-3 md:grid-cols-2">
        {summaryItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3"
          >
            <item.icon className="h-4 w-4 text-terra" />
            <div>
              <p className="text-xs text-textSecondary">{item.label}</p>
              <p className="font-medium">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Special Rooms */}
      {inputs.specialRooms.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-textSecondary">Must-Have Spaces</p>
          <div className="flex flex-wrap gap-2">
            {inputs.specialRooms.map((room) => (
              <span key={room} className="rounded-full bg-terra/20 px-3 py-1 text-xs text-terra">
                {room}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Special Notes */}
      {inputs.specialNotes && (
        <div className="space-y-2">
          <p className="text-sm text-textSecondary">Special Notes</p>
          <p className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm">{inputs.specialNotes}</p>
        </div>
      )}

      {/* Generate Button */}
      <Button className="w-full gap-2 py-4 text-base" onClick={onGenerate}>
        <Wand2 className="h-5 w-5" />
        Generate My Naksha
      </Button>

      <p className="text-center text-xs text-textSecondary">
        This will use 1 generation from your daily limit
      </p>
    </div>
  );
}
