"use client";

import { DesignInputs } from "@/types/form";
import { StyleSelector } from "@/components/generator/StyleSelector";
import { FloorSelector } from "@/components/generator/FloorSelector";
import { BudgetSelector } from "@/components/generator/BudgetSelector";
import { Palette, Building2, Wallet } from "lucide-react";

interface StepDesignPrefsProps {
  inputs: DesignInputs;
  onChange: (updates: Partial<DesignInputs>) => void;
}

export function StepDesignPrefs({ inputs, onChange }: StepDesignPrefsProps) {
  return (
    <div className="glass-card space-y-6 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-terra/20">
          <Palette className="h-5 w-5 text-terra" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Design Preferences</h3>
          <p className="text-sm text-textSecondary">Customize your home&apos;s style and structure</p>
        </div>
      </div>

      {/* Architectural Style */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-textSecondary" />
          <label className="text-sm font-medium">Architectural Style</label>
        </div>
        <StyleSelector value={inputs.style} onChange={(style) => onChange({ style })} />
      </div>

      {/* Floors */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-textSecondary" />
          <label className="text-sm font-medium">Number of Floors</label>
        </div>
        <FloorSelector value={inputs.floors} onChange={(floors) => onChange({ floors })} />
      </div>

      {/* Budget Tier */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Wallet className="h-4 w-4 text-textSecondary" />
          <label className="text-sm font-medium">Budget Tier</label>
        </div>
        <BudgetSelector value={inputs.budgetTier} onChange={(budgetTier) => onChange({ budgetTier })} />
      </div>
    </div>
  );
}
