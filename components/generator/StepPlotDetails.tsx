"use client";

import { DesignInputs, PlotUnit } from "@/types/form";
import { Input } from "@/components/ui/Input";
import { CompassSelector } from "@/components/generator/CompassSelector";
import { Ruler, ArrowRightLeft } from "lucide-react";

interface StepPlotDetailsProps {
  inputs: DesignInputs;
  onChange: (updates: Partial<DesignInputs>) => void;
}

export function StepPlotDetails({ inputs, onChange }: StepPlotDetailsProps) {
  const areaSqFt = inputs.plotUnit === "ft"
    ? inputs.plotLength * inputs.plotWidth
    : inputs.plotLength * inputs.plotWidth * 10.764;

  const areaSqM = inputs.plotUnit === "m"
    ? inputs.plotLength * inputs.plotWidth
    : inputs.plotLength * inputs.plotWidth * 0.0929;

  const toggleUnit = () => {
    const newUnit: PlotUnit = inputs.plotUnit === "ft" ? "m" : "ft";
    // Convert values when switching units
    const conversion = newUnit === "m" ? 0.3048 : 3.28084;
    onChange({
      plotUnit: newUnit,
      plotLength: Math.round(inputs.plotLength * conversion * 10) / 10,
      plotWidth: Math.round(inputs.plotWidth * conversion * 10) / 10
    });
  };

  return (
    <div className="glass-card space-y-6 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-terra/20">
          <Ruler className="h-5 w-5 text-terra" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Plot Dimensions</h3>
          <p className="text-sm text-textSecondary">Enter your plot size to get started</p>
        </div>
      </div>

      {/* Unit Toggle */}
      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3">
        <span className="text-sm text-textSecondary">Measurement Unit</span>
        <button
          onClick={toggleUnit}
          className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-sm transition hover:bg-white/20"
        >
          <span className={inputs.plotUnit === "ft" ? "font-semibold text-terra" : "text-textSecondary"}>Feet</span>
          <ArrowRightLeft className="h-3 w-3 text-textSecondary" />
          <span className={inputs.plotUnit === "m" ? "font-semibold text-terra" : "text-textSecondary"}>Meters</span>
        </button>
      </div>

      {/* Dimension Inputs */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm text-textSecondary">Plot Length</label>
          <div className="relative">
            <Input
              type="number"
              min={1}
              max={500}
              value={inputs.plotLength}
              onChange={(e) => onChange({ plotLength: Number(e.target.value) })}
              className="pr-12"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-textSecondary">
              {inputs.plotUnit}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-textSecondary">Plot Width</label>
          <div className="relative">
            <Input
              type="number"
              min={1}
              max={500}
              value={inputs.plotWidth}
              onChange={(e) => onChange({ plotWidth: Number(e.target.value) })}
              className="pr-12"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-textSecondary">
              {inputs.plotUnit}
            </span>
          </div>
        </div>
      </div>

      {/* Area Preview */}
      <div className="rounded-lg border border-gold/20 bg-gold/5 p-4">
        <p className="text-sm text-textSecondary">Total Plot Area</p>
        <p className="text-xl font-semibold text-gold">
          {Math.round(areaSqFt).toLocaleString()} sq ft · {Math.round(areaSqM).toLocaleString()} m²
        </p>
      </div>

      <CompassSelector value={inputs.facing} onChange={(facing) => onChange({ facing })} />
    </div>
  );
}
