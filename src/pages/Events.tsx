import { useMemo, useState } from "react";
import { CalendarDays, Landmark, Building2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EventFilters } from "@/components/events/EventFilters";
import { EventGrid } from "@/components/events/EventGrid";
import { EVENTS, type EventFilter } from "@/data/events";

export function Events() {
  const [filter, setFilter] = useState<EventFilter>("all");

  const central = useMemo(() => EVENTS.filter((e) => e.category === "central"), []);
  const departmental = useMemo(() => EVENTS.filter((e) => e.category === "departmental"), []);

  const filteredCentral = filter === "all" || filter === "central" ? central : [];
  const filteredDepartmental = filter === "all" || filter === "departmental" ? departmental : [];

  return (
    <>
      <PageHeader
        icon={CalendarDays}
        eyebrow="Programme"
        title="Events"
        description="[Events Page Description — placeholder copy introducing the full event lineup goes here.]"
      />
      <section className="section">
        <div className="container">
          <div className="filters-row">
            <EventFilters active={filter} onChange={setFilter} />
          </div>

          {(filter === "all" || filter === "central") && (
            <>
              <SectionHeading
                eyebrow="Flagship"
                title="Central Events"
                align="left"
                description="[Central Events Description — placeholder copy about the main stage events goes here.]"
                icon={<Landmark size={16} />}
              />
              <EventGrid events={filteredCentral} />
            </>
          )}

          {(filter === "all" || filter === "departmental") && (
            <>
              <SectionHeading
                eyebrow="Departments"
                title="Departmental Events"
                align="left"
                description="[Departmental Events Description — placeholder copy about department-hosted events goes here.]"
                icon={<Building2 size={16} />}
              />
              <EventGrid events={filteredDepartmental} />
            </>
          )}
        </div>
      </section>
    </>
  );
}
