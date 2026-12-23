import { Trophy, ListChecks, Info, Users, Wallet, BedDouble, FileDown, Phone, ArrowLeft, CalendarDays, MapPin, Clock3 } from "lucide-react";
import type { EventItem } from "@/data/events";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

/** The event banner: category, title, date/venue/time meta. */
export function EventDetailsHeader({ event }: { event: EventItem }) {
  return (
    <header className="event-hero">
      <ImagePlaceholder ratio="21/9" label="Event Banner Placeholder" icon={46} radius="0" />
      <div className="container event-hero-body">
        <motion.span
          className={`chip ${event.category === "central" ? "" : "chip-teal"}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {event.categoryLabel}
        </motion.span>
        <motion.h1
          className="h-display event-title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
        >
          {event.title}
        </motion.h1>
        <motion.div
          className="event-meta-row"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          <span><CalendarDays size={15} /> {event.date}</span>
          <span><MapPin size={15} /> {event.venue}</span>
          <span><Clock3 size={15} /> {event.time}</span>
        </motion.div>
      </div>
    </header>
  );
}

/** Prize distribution for this event. */
export function PrizeSection({ event }: { event: EventItem }) {
  return (
    <section className="detail-card card" aria-label="Prizes">
      <h2 className="detail-title"><Trophy size={18} /> Prize Distribution</h2>
      <div className="detail-prize-grid">
        {event.prize.map((p) => (
          <div key={p.label} className="detail-prize">
            <span>{p.label}</span>
            <strong className="h-display">{p.amount}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Rules and regulations list. */
export function RulesSection({ event }: { event: EventItem }) {
  return (
    <section className="detail-card card" aria-label="Rules and regulations">
      <h2 className="detail-title"><ListChecks size={18} /> Rules &amp; Regulations</h2>
      <ol className="detail-rules">
        {event.rules.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ol>
    </section>
  );
}

/** Registration info: team size, fee, accommodation, problem statement + CTA. */
export function RegistrationSection({ event }: { event: EventItem }) {
  return (
    <section className="detail-card card" aria-label="Registration information">
      <h2 className="detail-title"><Info size={18} /> Registration</h2>
      <div className="detail-info-grid">
        <div className="detail-info"><Users size={16} /><div><span>Team Size</span><strong>{event.teamSize}</strong></div></div>
        <div className="detail-info"><Wallet size={16} /><div><span>Registration Fee</span><strong>{event.fee}</strong></div></div>
      </div>
      <div className="detail-info detail-info-wide">
        <BedDouble size={16} />
        <div>
          <span>Accommodation</span>
          <p>{event.accommodation}</p>
        </div>
      </div>
      <div className="detail-actions">
        {event.problemStatementLink && event.problemStatementLink !== "#" && (
          <PrimaryButton href={event.problemStatementLink} block icon={<FileDown size={16} />}>
            Download Problem Statement
          </PrimaryButton>
        )}
        {event.registrationLink ? (
          <PrimaryButton href={event.registrationLink} variant="secondary" block>
            Register for this Event
          </PrimaryButton>
        ) : (
          <PrimaryButton href="#" variant="secondary" block>
            Register for this Event
          </PrimaryButton>
        )}
      </div>
    </section>
  );
}

/** Coordinator contacts. */
export function CoordinatorsSection({ event }: { event: EventItem }) {
  return (
    <section className="detail-card card" aria-label="Coordinators">
      <h2 className="detail-title"><Phone size={18} /> Event Coordinators</h2>
      <div className="detail-coord-grid">
        {event.coordinators.map((c, i) => (
          <div key={i} className="detail-coord">
            <ImagePlaceholder ratio="1" height="72px" label="Coordinator" icon={22} radius="50%" style={{ width: 72, flex: "none" }} />
            <div>
              <strong>{c.name}</strong>
              <span>{c.phone}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Back to events link at the end of the details page. */
export function BackToEvents() {
  return (
    <div className="container detail-back">
      <Link to="/events" className="btn btn-ghost btn-sm">
        <ArrowLeft size={15} /> Back to Events
      </Link>
    </div>
  );
}
