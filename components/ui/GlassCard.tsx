import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("glass-card p-5", className)}>{children}</div>;
}
