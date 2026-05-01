"use client";

import { Zap, Crown } from "lucide-react";

interface UsageMeterProps {
  used: number;
  limit: number | "unlimited";
  plan?: "free" | "pro";
}

export function UsageMeter({ used, limit, plan = "free" }: UsageMeterProps) {
  const percent = limit === "unlimited" ? (plan === "pro" ? 25 : 0) : Math.min(100, (used / limit) * 100);
  const remaining = limit === "unlimited" ? "∞" : Math.max(0, limit - used);

  return (
    <div className="glass-card p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-gold" />
          <span className="font-medium">Daily Generations</span>
        </div>
        <span
          className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
            plan === "pro" ? "bg-gold/20 text-gold" : "bg-white/10 text-textSecondary"
          }`}
        >
          {plan === "pro" && <Crown className="h-3 w-3" />}
          {plan === "pro" ? "Pro" : "Free"}
        </span>
      </div>

      <div className="mb-2 h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-terra to-gold transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-textSecondary">
          {limit === "unlimited" ? (
            <span className="text-gold">Unlimited generations</span>
          ) : (
            <>
              <span className="font-medium text-textPrimary">{used}</span>
              <span className="text-textSecondary"> / {limit} used</span>
            </>
          )}
        </span>
        {limit !== "unlimited" && (
          <span className="text-textSecondary">
            {remaining === 0 ? (
              <span className="text-terra">Limit reached</span>
            ) : (
              <>{remaining} remaining</>
            )}
          </span>
        )}
      </div>
    </div>
  );
}
