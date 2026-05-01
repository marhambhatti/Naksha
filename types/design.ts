import type { DesignInputs } from "@/types/form";

export interface GeneratedDesign {
  floorPlanUrl?: string;
  renderUrl?: string;
  floorPlanPrompt: string;
  renderPrompt: string;
  seed2d: number;
  seed3d: number;
  generationTimeMs: number;
  disclaimer: string;
  isMock?: boolean;
}

export interface DesignRecord extends DesignInputs {
  id: string;
  slug: string;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
  floorPlanUrl: string | null;
  renderUrl: string | null;
  isPublic: boolean;
  viewCount: number;
}
