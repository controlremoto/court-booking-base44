import React from 'react';
import { cn } from "@/lib/utils";
import { Clock, Check } from 'lucide-react';

export default function SlotGrid({ slots, selectedSlot, onSelect }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {slots.map((slot) => (
        <button
          key={slot.time}
          disabled={!slot.available}
          onClick={() => onSelect(slot.time)}
          className={cn(
            "relative flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 border",
            !slot.available && "bg-muted/50 text-muted-foreground/40 border-transparent cursor-not-allowed line-through",
            slot.available && selectedSlot !== slot.time && "bg-card border-border hover:border-primary hover:bg-primary/5 cursor-pointer",
            selectedSlot === slot.time && "bg-primary text-primary-foreground border-primary shadow-md"
          )}
        >
          <Clock className="h-3.5 w-3.5" />
          {slot.time}
          {selectedSlot === slot.time && (
            <Check className="h-3.5 w-3.5 absolute top-1.5 right-1.5" />
          )}
        </button>
      ))}
    </div>
  );
}