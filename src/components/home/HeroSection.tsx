import { CalendarDays, MapPin, Clock3, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { PendulumHero } from "./PendulumHero";
import { SITE } from "@/data/site";
import { PrimaryButton } from "@/components/common/PrimaryButton";

/**
 * HOME HERO — the pendulum section exactly as the original, with the festival's
 * header and foot content: date/location/duration info chips, CTAs and tagline.
 * The swinging 3D tile, cord wipe and question rotation are untouched.
 */
export function HeroSection() {
  return (
    <div className="hero-wrap">
      <PendulumHero
        questions={SITE.questions}
        answer={SITE.answer}
        answerLink={SITE.answerLink}
        colors={SITE.colors}
        wipe={SITE.wipe}
        speed={SITE.speed}
        uppercase={SITE.uppercase}
        letters={SITE.letters}
        logo={SITE.logo}
        tileScale={SITE.tileScale}
        foot={
          <>
            <div className="hero-chips" aria-label="Event information">
              <span className="hero-chip"><CalendarDays size={14} /> March 7, 2027</span>
              <span className="hero-chip"><MapPin size={14} /> KIT CoEK, Kolhapur</span>
              <span className="hero-chip"><Clock3 size={14} /> 1 Day Event</span>
            </div>
            <div className="hero-ctas">
              <PrimaryButton href="/events" variant="white" icon={<ArrowRight size={16} />}>
                Explore Events
              </PrimaryButton>
              <PrimaryButton href="#" variant="secondary" icon={<Sparkles size={16} />}>
                Register Now
              </PrimaryButton>
            </div>
            <span className="hero-tagline">{SITE.tagline}</span>
          </>
        }
      />
    </div>
  );
}

/** Animated info strip directly under the hero (date / location / duration cards). */
export function InfoCards() {
  const cards = [
    { icon: CalendarDays, label: "Event Date", value: "March 7, 2027" },
    { icon: MapPin, label: "Location", value: "KIT CoEK, Kolhapur" },
    { icon: Clock3, label: "Duration", value: "1 Day" },
  ];
  return (
    <section className="section-tight info-strip" aria-label="Event information cards">
      <div className="container info-grid">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            className="card card-hover info-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ 
              duration: 0.5, 
              delay: i * 0.1, 
              ease: [0.22, 1, 0.36, 1] 
            }}
            whileHover={{ y: -6, scale: 1.03 }}
          >
            <span className="info-icon"><c.icon size={22} strokeWidth={1.7} /></span>
            <div>
              <span className="info-label">{c.label}</span>
              <strong className="info-value">{c.value}</strong>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
