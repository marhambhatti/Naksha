"use client";

import { cn } from "@/lib/utils";

interface Option {
  label: string;
  value: string;
}

export function SegmentedControl({
  options,
  value,
  onChange
}: {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {options.map((option) => (
        <button
          type="button"
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "rounded-lg border px-3 py-2 text-sm",
            value === option.value ? "border-gold bg-gold/20 text-white" : "border-white/20 bg-white/5"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
