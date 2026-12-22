import { EVENT_CATEGORIES, type EventFilter } from "@/data/events";
import { cn } from "@/lib/utils";

export interface EventFiltersProps {
  active: EventFilter;
  onChange: (f: EventFilter) => void;
}

export function EventFilters({ active, onChange }: EventFiltersProps) {
  const labels: Record<EventFilter, string> = { all: "All", central: "Central", departmental: "Departmental" };
  return (
    <div className="filters" role="tablist" aria-label="Event category filters">
      {EVENT_CATEGORIES.map((c) => (
        <button
          key={c}
          role="tab"
          aria-selected={active === c}
          className={cn("filter-btn", active === c && "filter-btn-active")}
          onClick={() => onChange(c)}
        >
          {labels[c]}
        </button>
      ))}
    </div>
  );
}
