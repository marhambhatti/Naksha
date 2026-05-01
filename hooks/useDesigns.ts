"use client";

import { useQuery } from "@tanstack/react-query";

export function useDesign(slug: string) {
  return useQuery({
    queryKey: ["design", slug],
    queryFn: async () => {
      const res = await fetch(`/api/designs/${slug}`);
      if (!res.ok) throw new Error("Design not found");
      return res.json();
    }
  });
}
