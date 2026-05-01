import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "var(--bg-base)",
        deep: "var(--bg-deep)",
        surface: "var(--bg-surface)",
        elevated: "var(--bg-elevated)",
        terra: "var(--terra)",
        gold: "var(--gold)",
        sage: "var(--sage)",
        textPrimary: "var(--text-primary)",
        textSecondary: "var(--text-secondary)"
      },
      borderRadius: {
        glass: "20px"
      },
      boxShadow: {
        glass: "var(--glass-shadow)",
        terra: "0 6px 28px rgba(196,112,79,0.45)"
      },
      backgroundImage: {
        "naksha-bg":
          "radial-gradient(ellipse 120% 80% at 20% 0%, #1A2535 0%, #0E1117 50%, #0A0F0D 100%)",
        "blueprint-grid":
          "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)"
      },
      animation: {
        "fade-up": "fadeUp 0.4s ease-out",
        shimmer: "shimmer 2s linear infinite",
        "pulse-soft": "pulseSoft 1.8s ease-in-out infinite"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.65" },
          "50%": { opacity: "1" }
        }
      }
    }
  },
  plugins: []
};

export default config;
