"use client";

import { DesignInputs } from "@/types/form";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { RoomChipGrid } from "@/components/generator/RoomChipGrid";
import { BedDouble, Bath, FileText } from "lucide-react";

interface StepRoomReqsProps {
  inputs: DesignInputs;
  onChange: (updates: Partial<DesignInputs>) => void;
}

export function StepRoomReqs({ inputs, onChange }: StepRoomReqsProps) {
  const toggleRoom = (room: string) => {
    const exists = inputs.specialRooms.includes(room);
    onChange({
      specialRooms: exists ? inputs.specialRooms.filter((r) => r !== room) : [...inputs.specialRooms, room]
    });
  };

  return (
    <div className="glass-card space-y-6 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-terra/20">
          <BedDouble className="h-5 w-5 text-terra" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Room Requirements</h3>
          <p className="text-sm text-textSecondary">Configure your space needs</p>
        </div>
      </div>

      {/* Bedrooms */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <BedDouble className="h-4 w-4 text-textSecondary" />
          <label className="text-sm font-medium">Number of Bedrooms</label>
        </div>
        <SegmentedControl
          options={["1", "2", "3", "4", "5", "6", "7", "8+"].map((value) => ({ label: value, value }))}
          value={String(inputs.bedrooms)}
          onChange={(v) => onChange({ bedrooms: Number(v.replace("+", "")) })}
        />
      </div>

      {/* Bathrooms */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Bath className="h-4 w-4 text-textSecondary" />
          <label className="text-sm font-medium">Number of Bathrooms</label>
        </div>
        <SegmentedControl
          options={["1", "2", "3", "4", "5", "6+"].map((value) => ({ label: value, value }))}
          value={String(inputs.bathrooms)}
          onChange={(v) => onChange({ bathrooms: Number(v.replace("+", "")) })}
        />
      </div>

      {/* Special Rooms */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Must-Have Spaces</label>
        <RoomChipGrid selected={inputs.specialRooms} onToggle={toggleRoom} />
      </div>

      {/* Special Notes */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-textSecondary" />
          <label className="text-sm font-medium">Special Notes</label>
          <span className="text-xs text-textSecondary">({inputs.specialNotes.length}/500)</span>
        </div>
        <textarea
          className="glass-input min-h-24 w-full rounded-xl p-3 text-sm"
          value={inputs.specialNotes}
          onChange={(e) => onChange({ specialNotes: e.target.value.slice(0, 500) })}
          placeholder="Any specific requirements? (e.g., 'Master bedroom should face east', 'Need space for home gym')"
          maxLength={500}
        />
      </div>
    </div>
  );
}
