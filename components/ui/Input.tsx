import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn("glass-input w-full px-3 py-2 text-sm outline-none", props.className)} />;
}
