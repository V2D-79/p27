import { Link } from "react-router-dom";
import { CalendarDays, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { EventItem } from "@/data/events";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";

export interface EventCardProps {
  event: EventItem;
  index?: number;
}

export function EventCard({ event, index = 0 }: EventCardProps) {
  return (
    <motion.div
      className="card card-hover event-card"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <ImagePlaceholder ratio="16/10" label="Event Poster Placeholder" radius="0" />
      <div className="event-card-body">
        <div className="event-card-tags">
          <span className={`chip ${event.category === "central" ? "" : "chip-teal"}`}>{event.categoryLabel}</span>
        </div>
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-desc">{event.shortDescription}</p>
        <div className="event-card-meta">
          <span className="event-card-date"><CalendarDays size={14} /> {event.date}</span>
          <Link to={`/events/${event.id}`} className="event-card-link">
            View Details <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
