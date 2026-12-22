/*
 * Card Marquee: original HorizonX component (https://horizonx.so/tools/card-marquee),
 * used under the HorizonX commercial licence (https://horizonx.so/terms).
 * The motion engine lives in src/lib/cardMarquee.ts; the cards come from
 * src/data/sponsorCards.ts.
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { SPONSOR_CARDS } from "@/data/sponsorCards";
import { mountCardMarquee } from "@/lib/cardMarquee";

/** The loop needs enough cards to fill the stage, so short lists repeat. */
const MIN_SLOTS = 8;
const EDGES = ["#1d1c1a", "#2a2722", "#33302a", "#241f1a"];
const ITEMS_KEY = JSON.stringify(SPONSOR_CARDS.map((c) => [c.src ?? "", c.title]));
const REPEATS = SPONSOR_CARDS.length ? Math.max(1, Math.ceil(MIN_SLOTS / SPONSOR_CARDS.length)) : 0;
const SLOTS = Array.from({ length: REPEATS }, (_, r) =>
  SPONSOR_CARDS.map((card, i) => ({ card, index: i, copy: r })),
).flat();

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

/** Our Sponsors: an endless row of portrait cards that drifts, follows the scroll and spreads under the pointer. */
export function SponsorsMarquee() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED_QUERY).matches);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_QUERY);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    return mountCardMarquee(stage, reduced);
  }, [ITEMS_KEY, reduced]);

  if (!SLOTS.length) return null;

  return (
    <section className="cm-section" aria-label="Sponsors">
      <div className="marquee-head">
        <span className="eyebrow">Our Sponsors</span>
      </div>
      <div className="cm-stage" ref={stageRef} role="region" aria-label="Sponsor cards">
        {SLOTS.map(({ card, index, copy }) => (
          <figure
            key={`${copy}-${index}`}
            className="cm-card"
            data-cm-card
            aria-hidden={copy > 0 ? true : undefined}
            style={{ "--cm-edge": EDGES[index % EDGES.length] } as CSSProperties}
          >
            {card.src ? (
              <img className="cm-img" src={card.src} alt={card.title} draggable={false} decoding="async" />
            ) : (
              <div className="cm-placeholder" />
            )}
            <figcaption className="cm-caption">
              <span className="cm-num">{String(index + 1).padStart(2, "0")}</span>
              <span className="cm-title">{card.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
