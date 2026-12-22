import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const STATS = [
  { label: "[Statistic Label]", suffix: "+" },
  { label: "[Statistic Label]", suffix: "+" },
  { label: "[Statistic Label]", suffix: "+" },
  { label: "[Statistic Label]", suffix: "+" },
];

/** Animated statistics placeholders: numbers count up when scrolled into view. */
export function StatisticsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShown(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section stats-section" ref={ref} aria-label="Statistics">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              className="stat"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="stat-value h-display">
                {shown ? <CountUp /> : <span className="stat-zero">0</span>}
                {s.suffix}
              </span>
              <span className="stat-label">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A stat counts up to a placeholder value (e.g. "10,000+" shape) when revealed. */
function CountUp() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const target = 10000;
    const t0 = performance.now();
    let id = 0;
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / 1800);
      const eased = 1 - Math.pow(2, -10 * p);
      setN(Math.round(target * eased));
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);
  return <span>{n.toLocaleString()}</span>;
}
