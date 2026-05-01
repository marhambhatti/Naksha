"use client";

const rooms = [
  "Prayer Room",
  "Open Kitchen",
  "Attached Baths",
  "Car Porch",
  "Garden / Lawn",
  "Drawing Room",
  "Store Room",
  "Servant Quarters",
  "Rooftop Access",
  "Home Office"
];

export function RoomChipGrid({ selected, onToggle }: { selected: string[]; onToggle: (room: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {rooms.map((room) => {
        const active = selected.includes(room);
        return (
          <button
            key={room}
            type="button"
            onClick={() => onToggle(room)}
            className={`rounded-full border px-3 py-1.5 text-sm ${active ? "border-gold bg-gold/20" : "border-white/20 bg-white/5"}`}
          >
            {room}
          </button>
        );
      })}
    </div>
  );
}
