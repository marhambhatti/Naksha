"use client";

const styles = [
  "Modern Minimalist",
  "Contemporary Pakistani",
  "Traditional Haveli",
  "Colonial Revival",
  "Islamic Geometric",
  "Mediterranean",
  "Scandinavian Fusion",
  "Brutalist Modern"
];

export function StyleSelector({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="grid gap-2 md:grid-cols-2">
      {styles.map((style) => (
        <button
          key={style}
          type="button"
          onClick={() => onChange(style)}
          className={`rounded-xl border p-3 text-left text-sm ${value === style ? "border-gold bg-gold/20" : "border-white/20 bg-white/5"}`}
        >
          {style}
        </button>
      ))}
    </div>
  );
}
