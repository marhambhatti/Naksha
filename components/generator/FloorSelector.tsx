"use client";

import { Floors } from "@/types/form";

const options: Floors[] = ["1", "2", "3", "B+G", "B+G+1"];

export function FloorSelector({ value, onChange }: { value: Floors; onChange: (f: Floors) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          type="button"
          key={option}
          onClick={() => onChange(option)}
          className={`rounded-lg border px-3 py-2 text-sm ${value === option ? "border-gold bg-gold/20" : "border-white/20"}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
