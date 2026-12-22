import { MARQUEE_SPONSORS } from "@/data/sponsors";

/** Continuously-moving sponsor logo marquee (pure CSS animation, pauses on hover). */
export function SponsorsMarquee() {
  const row = [...MARQUEE_SPONSORS, ...MARQUEE_SPONSORS];
  return (
    <section className="marquee-section" aria-label="Sponsors">
      <div className="marquee-head">
        <span className="eyebrow">Our Sponsors</span>
      </div>
      <div className="marquee" role="presentation">
        <div className="marquee-track">
          {row.map((id, i) => (
            <div key={`${id}-${i}`} className="marquee-card" aria-hidden={i >= MARQUEE_SPONSORS.length}>
              <span className="marquee-logo-ph" aria-label="Sponsor logo placeholder">
                LOGO
              </span>
              <span className="marquee-name">[Sponsor Name]</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
