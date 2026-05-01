"use client";

import { BudgetTier } from "@/types/form";

const options: { value: BudgetTier; label: string; icon: string }[] = [
  { value: "economy", label: "Economy", icon: "🧱" },
  { value: "standard", label: "Standard", icon: "🏠" },
  { value: "premium", label: "Premium", icon: "🏛️" },
  { value: "luxury", label: "Luxury", icon: "✨" }
];

export function BudgetSelector({ value, onChange }: { value: BudgetTier; onChange: (v: BudgetTier) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`rounded-xl border p-3 text-left ${value === option.value ? "border-gold bg-gold/20" : "border-white/20 bg-white/5"}`}
        >
          <span className="mr-2">{option.icon}</span>
          {option.label}
        </button>
      ))}
    </div>
  );
}
