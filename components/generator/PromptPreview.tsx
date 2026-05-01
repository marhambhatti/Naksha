import { DesignInputs } from "@/types/form";
import { buildExteriorPrompt, buildFloorPlanPrompt } from "@/lib/prompt-builder";

export function PromptPreview({ inputs }: { inputs: DesignInputs }) {
  return (
    <div className="glass-card space-y-3 p-4">
      <h4 className="font-medium">Prompt Inspector</h4>
      <pre className="max-h-40 overflow-auto text-xs text-textSecondary">{buildFloorPlanPrompt(inputs)}</pre>
      <pre className="max-h-40 overflow-auto text-xs text-textSecondary">{buildExteriorPrompt(inputs)}</pre>
    </div>
  );
}
