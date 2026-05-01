"use client";

import { motion } from "framer-motion";
import { Facing } from "@/types/form";
import { Compass, Info } from "lucide-react";

const directions: Facing[] = ["North", "East", "South", "West"];

const directionAngles: Record<Facing, number> = {
  North: 0,
  East: 90,
  South: 180,
  West: 270
};

const vastuRecommendations: Record<Facing, string> = {
  North: "Best for financial prosperity and positive energy",
  East: "Ideal for health and new beginnings",
  South: "Good for strength and stability",
  West: "Suitable for gains and fulfillment"
};

export function CompassSelector({ value, onChange }: { value: Facing; onChange: (f: Facing) => void }) {
  return (
    <div className="glass-card space-y-4 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/20">
          <Compass className="h-5 w-5 text-gold" />
        </div>
        <div>
          <h4 className="font-semibold">Facing Direction</h4>
          <p className="text-sm text-textSecondary">Select main entrance orientation</p>
        </div>
      </div>

      {/* Interactive Compass */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-48 w-48">
          {/* Compass SVG */}
          <svg viewBox="0 0 200 200" className="h-full w-full">
            {/* Outer ring */}
            <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(212,175,55,0.3)" strokeWidth="1" />

            {/* Direction markers */}
            {directions.map((dir) => {
              const angle = directionAngles[dir];
              const rad = (angle * Math.PI) / 180;
              const x1 = 100 + 75 * Math.sin(rad);
              const y1 = 100 - 75 * Math.cos(rad);
              const x2 = 100 + 85 * Math.sin(rad);
              const y2 = 100 - 85 * Math.cos(rad);

              return (
                <g key={dir}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
                  <text
                    x={100 + 70 * Math.sin(rad)}
                    y={100 - 70 * Math.cos(rad)}
                    fill={value === dir ? "#D4AF37" : "rgba(240,237,230,0.6)"}
                    fontSize="14"
                    fontWeight={value === dir ? "bold" : "normal"}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {dir[0]}
                  </text>
                </g>
              );
            })}

            {/* Rotating needle */}
            <motion.g
              initial={{ rotate: 0 }}
              animate={{ rotate: directionAngles[value] }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              style={{ transformOrigin: "100px 100px" }}
            >
              {/* North pointer */}
              <path d="M100 100 L100 30" stroke="#C4704F" strokeWidth="3" strokeLinecap="round" />
              <polygon points="100,25 95,35 100,32 105,35" fill="#C4704F" />
              {/* South pointer */}
              <path d="M100 100 L100 170" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" />
            </motion.g>

            {/* Center circle */}
            <circle cx="100" cy="100" r="8" fill="#0E1117" stroke="#D4AF37" strokeWidth="2" />
          </svg>
        </div>

        {/* Direction buttons */}
        <div className="grid grid-cols-4 gap-2">
          {directions.map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => onChange(direction)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                value === direction
                  ? "border-gold bg-gold/20 text-gold"
                  : "border-white/20 bg-white/5 text-textSecondary hover:bg-white/10"
              }`}
            >
              {direction}
            </button>
          ))}
        </div>

        {/* Vastu/Qibla info */}
        <div className="flex items-start gap-2 rounded-lg border border-gold/20 bg-gold/5 p-3">
          <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" />
          <div>
            <p className="text-xs font-medium text-gold">Vastu Recommendation</p>
            <p className="text-xs text-textSecondary">{vastuRecommendations[value]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
