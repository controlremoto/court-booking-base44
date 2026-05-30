import React from 'react';
import { cn } from "@/lib/utils";

export default function DaySelector({ days, selectedDay, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {days.map((day) => (
        <button
          key={day.date}
          onClick={() => onSelect(day.date)}
          className={cn(
            "flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
            selectedDay === day.date
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-card border border-border hover:bg-muted"
          )}
        >
          {day.label}
        </button>
      ))}
    </div>
  );
}