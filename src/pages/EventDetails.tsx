import { useParams, Link } from "react-router-dom";
import { SearchX } from "lucide-react";
import { EVENTS } from "@/data/events";
import {
  EventDetailsHeader,
  PrizeSection,
  RulesSection,
  RegistrationSection,
  CoordinatorsSection,
  BackToEvents,
} from "@/components/events/EventDetailsParts";
import { motion } from "framer-motion";

export function EventDetails() {
  const { eventId } = useParams<{ eventId: string }>();
  const event = EVENTS.find((e) => e.id === eventId);

  if (!event) {
    return (
      <section className="section" style={{ textAlign: "center", paddingTop: "140px" }}>
        <SearchX size={52} style={{ margin: "0 auto 18px", color: "var(--accent)" }} />
        <h1 className="h-display" style={{ fontSize: "clamp(34px, 5vw, 56px)", marginBottom: "10px" }}>
          Event Not Found
        </h1>
        <p style={{ color: "var(--ink-soft)", marginBottom: "26px" }}>
          [Not-found state — the event id “{eventId}” doesn’t match any placeholder event.]
        </p>
        <Link to="/events" className="btn btn-primary">Back to Events</Link>
      </section>
    );
  }

  return (
    <>
      <EventDetailsHeader event={event} />
      <section className="section">
        <div className="container event-detail-grid">
          <motion.div
            className="event-detail-main"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="card detail-card">
              <h2 className="detail-title">About this Event</h2>
              {event.description.map((p, i) => (
                <p key={i} className="detail-p">{p}</p>
              ))}
            </div>
            <RulesSection event={event} />
          </motion.div>
          <motion.aside
            className="event-detail-side"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <PrizeSection event={event} />
            <RegistrationSection event={event} />
            <CoordinatorsSection event={event} />
          </motion.aside>
        </div>
      </section>
      <BackToEvents />
      <div className="section-tight" />
    </>
  );
}
