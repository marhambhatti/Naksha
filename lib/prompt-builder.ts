import type { DesignInputs } from "@/types/form";

const budgetDescriptors: Record<DesignInputs["budgetTier"], string> = {
  economy: "basic cement plaster finish, functional layout, cost-optimized",
  standard: "tiled flooring, painted walls, moderate landscaping",
  premium: "marble flooring, designer facade, manicured garden, quality fixtures",
  luxury:
    "Italian marble, smart home features, elaborate facade, luxury finishes, infinity pool potential"
};

const styleEnrichments: Record<string, string> = {
  "Contemporary Pakistani":
    "flat roof, whitewashed walls, Islamic geometric jali screens, shaded verandah",
  "Traditional Haveli":
    "courtyard-centered layout, ornate wooden details, arched doorways, decorative tiles",
  "Modern Minimalist": "clean lines, large glass windows, open plan, neutral palette",
  "Colonial Revival": "columns, symmetrical facade, wrap-around porch, brick or stucco",
  "Islamic Geometric":
    "geometric mashrabiya screens, pointed arches, dome reference, calligraphic details",
  Mediterranean: "terracotta roof tiles, arched windows, warm stucco, wrought iron details",
  "Scandinavian Fusion":
    "large windows, wood cladding, flat or low-pitched roof, indoor-outdoor flow",
  "Brutalist Modern": "exposed concrete, bold geometric masses, cantilevers, industrial aesthetic"
};

export function buildFloorPlanPrompt(inputs: DesignInputs): string {
  const rooms = inputs.specialRooms.length
    ? `must-have spaces: ${inputs.specialRooms.join(", ")}`
    : "balanced family room distribution";

  return `Professional architectural 2D floor plan blueprint, technical top-down orthographic drawing, ${inputs.plotLength}${inputs.plotUnit} x ${inputs.plotWidth}${inputs.plotUnit} rectangular plot, ${inputs.bedrooms} bedrooms with ${inputs.bathrooms} bathrooms, ${inputs.floors} storey residential house, ${inputs.style} architectural style, main entrance ${inputs.facing}-facing, ${rooms}, dimensioned rooms with labels, structural walls in black, doors with swing arcs, windows marked, kitchen and wet areas indicated, staircase layout for multi-floor, scale grid overlay, white background, clean professional drafting, AutoCAD-style linework, room square footage labels, north arrow indicator. Additional notes: ${inputs.specialNotes || "none"}.`;
}

export function buildExteriorPrompt(inputs: DesignInputs): string {
  const styleBoost = styleEnrichments[inputs.style] ?? "balanced modern South Asian facade";
  const finish = budgetDescriptors[inputs.budgetTier];
  const modernWeight = (inputs.styleIntensity / 100).toFixed(2);

  return `Photorealistic architectural 3D visualization, ${inputs.style} style ${inputs.floors}-storey residential house exterior, ${inputs.plotLength}x${inputs.plotWidth} ${inputs.plotUnit} plot footprint, ${inputs.facing}-facing main facade, ${finish}, ${styleBoost}, lush South Asian garden landscaping, marble or granite driveway, golden hour warm lighting, shallow depth of field, 8K ultra-detailed render, architectural photography style, professional real estate visualization, dramatic sky, pride-of-ownership composition, modernity-weight ${modernWeight}. Additional notes: ${inputs.specialNotes || "none"}.`;
}

export function buildPollinationsUrl(prompt: string, seed: number, width: number, height: number): string {
  const encoded = encodeURIComponent(prompt);
  return `https://image.pollinations.ai/prompt/${encoded}?width=${width}&height=${height}&nologo=true&seed=${seed}`;
}
