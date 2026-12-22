import { useEffect, useRef, useState } from "react";

/** Reveal children with a smooth rise when scrolled into view (uses native IntersectionObserver). */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, shown };
}

/** Animated number counter (used for prize & statistics placeholders). */
export function useCountUp(target: number, opts?: { duration?: number; step?: number }) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const duration = opts?.duration ?? 1600;
  const stepMs = opts?.step ?? 28;

  useEffect(() => {
    if (!started) return;
    const t0 = performance.now();
    const id = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / duration);
      // easeOutExpo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setValue(target * eased);
      if (p >= 1) clearInterval(id);
    }, stepMs);
    return () => clearInterval(id);
  }, [started, target, duration, stepMs]);

  return { value, start: () => setStarted(true) };
}
