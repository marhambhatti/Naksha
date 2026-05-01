"use client";

import { useMutation } from "@tanstack/react-query";
import { DesignInputs } from "@/types/form";

export function useGenerate() {
  return useMutation({
    mutationFn: async (payload: DesignInputs) => {
      const res = await fetch("/api/generate", { method: "POST", body: JSON.stringify(payload) });
      if (!res.ok) throw new Error("Generation failed");
      return res.json();
    }
  });
}
