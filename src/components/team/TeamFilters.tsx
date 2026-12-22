import { TEAM_CATEGORIES } from "@/data/team";
import { cn } from "@/lib/utils";

export interface TeamFiltersProps {
  active: string;
  onChange: (id: string) => void;
}

export function TeamFilters({ active, onChange }: TeamFiltersProps) {
  return (
    <div className="filters" role="tablist" aria-label="Team category filters">
      {TEAM_CATEGORIES.map((c) => (
        <button
          key={c.id}
          role="tab"
          aria-selected={active === c.id}
          className={cn("filter-btn", active === c.id && "filter-btn-active")}
          onClick={() => onChange(c.id)}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
