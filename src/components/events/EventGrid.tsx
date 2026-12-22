import { motion } from "framer-motion";
import type { EventItem } from "@/data/events";
import { EventCard } from "./EventCard";

export interface EventGridProps {
  events: EventItem[];
}

export function EventGrid({ events }: EventGridProps) {
  if (!events.length) {
    return <p className="grid-empty">[No events in this category — placeholder empty state.]</p>;
  }
  return (
    <motion.div layout className="grid-cards">
      {events.map((e, i) => (
        <EventCard key={e.id} event={e} index={i} />
      ))}
    </motion.div>
  );
}
