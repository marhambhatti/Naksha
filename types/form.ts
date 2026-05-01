export type PlotUnit = "ft" | "m";
export type Floors = "1" | "2" | "3" | "B+G" | "B+G+1";
export type BudgetTier = "economy" | "standard" | "premium" | "luxury";
export type Facing = "North" | "South" | "East" | "West";
export type OutputType = "2d" | "3d" | "both";

export interface DesignInputs {
  plotLength: number;
  plotWidth: number;
  plotUnit: PlotUnit;
  bedrooms: number;
  bathrooms: number;
  floors: Floors;
  budgetTier: BudgetTier;
  facing: Facing;
  style: string;
  specialRooms: string[];
  specialNotes: string;
  outputType: OutputType;
  styleIntensity: number;
}
