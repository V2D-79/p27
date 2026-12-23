import { useEffect, useRef, useState } from "react";
import { createPendulum } from "@/lib/pendulum/engine";
import type { Pendulum, PendulumOptions } from "@/lib/pendulum/engine";

export interface PendulumHeroProps extends PendulumOptions {
  className?: string;
  /** Content rendered inside the hero's foot area (tagline, links). */
  foot?: React.ReactNode;
}

/**
 * The swinging pendulum hero, exactly as the original template.
 * The markup below mirrors the template's DOM; the engine moves it.
 */
export function PendulumHero({ className, foot, ...options }: PendulumHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const instRef = useRef<Pendulum | null>(null);
  const optsRef = useRef(options);
  const optsKey = JSON.stringify(options);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    
    // Manually set initial text and make question visible during loading period
    const qTextEl = ref.current.querySelector<HTMLElement>('[data-q]');
    const aTextEl = ref.current.querySelector<HTMLElement>('[data-a]');
    const qLineEl = ref.current.querySelector<HTMLElement>('.pd-q');
    const aLineEl = ref.current.querySelector<HTMLElement>('.pd-a');
    
    if (qTextEl && aTextEl) {
      const firstQuestion = options.questions?.[0];
      const questionText = typeof firstQuestion === "string" ? firstQuestion : firstQuestion?.text ?? "Ready to compete?";
      qTextEl.textContent = questionText;
      aTextEl.textContent = options.answer || "Pioneer 2K27.";
      
      // Initially show the question text fully visible
      if (qLineEl) qLineEl.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
      if (aLineEl) {
        aLineEl.style.clipPath = 'polygon(0 0, 0 0, 0 0)'; // Hide answer initially
        aLineEl.style.visibility = 'visible'; // Override CSS hiding
      }
    }
    
    // Delay pendulum initialization by 2 seconds to show the question text
    const initTimer = setTimeout(() => {
      if (ref.current) {
        const inst = createPendulum(ref.current, optsRef.current);
        instRef.current = inst;
        setIsReady(true);
        
        // After a short delay, ensure both texts are visible for the pendulum to control
        setTimeout(() => {
          if (qLineEl) qLineEl.style.clipPath = '';
          if (aLineEl) aLineEl.style.clipPath = '';
        }, 100);
      }
    }, 2000);
    
    return () => {
      clearTimeout(initTimer);
      instRef.current?.destroy();
      instRef.current = null;
    };
  }, [options.questions, options.answer]);

  useEffect(() => {
    optsRef.current = options;
    instRef.current?.update(options);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optsKey]);

  return (
    <section
      ref={ref}
      className={`pd pd-upper${options.wipe ? " pd-wipe-on" : ""}${isReady ? " pd-ready" : ""}${className ? ` ${className}` : ""}`}
      style={{ ["--pd-font" as string]: "var(--font-head)", ["--pd-track" as string]: "-0.035em" }}
    >
      <div className="pd-wipe" aria-hidden="true" />
      <div className="pd-glow" aria-hidden="true" />
      <h1 className="pd-sr" data-sr="true">
        {qTexts(options).join(" ")} {options.answer}
      </h1>
      <div className="pd-lines" aria-hidden="true">
        <p className="pd-line pd-q">
          <span data-q="true">{qText(options)}</span>
        </p>
        <p className="pd-line pd-a">
          <span data-a="true">{options.answer}</span>
        </p>
      </div>
      <a className="pd-hit" href={options.answerLink || "#"} aria-label={options.answer} />
      <div className="pd-shadow" aria-hidden="true" />
      <svg className="pd-cord" aria-hidden="true">
        <line />
        <circle r="3.4" />
      </svg>
      <canvas className="pd-gl" aria-hidden="true" />
      <span className="pd-grab" aria-hidden="true" />
      {foot ? <div className="pd-foot">{foot}</div> : null}
    </section>
  );
}

const qTexts = (o: PendulumOptions): string[] =>
  (o.questions || []).map((q) => (typeof q === "string" ? q : q?.text ?? ""));

const qText = (o: PendulumOptions) => qTexts(o)[0] || "Need a hand?";
