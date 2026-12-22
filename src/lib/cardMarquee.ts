/*
 * Card Marquee engine.
 *
 * Original HorizonX component: https://horizonx.so/tools/card-marquee
 * Copied by a HorizonX member and used under the HorizonX commercial licence
 * (https://horizonx.so/terms). Keep this notice with the code.
 *
 * An endless row of portrait cards. It drifts on its own, rides the page scroll
 * and spreads apart under the pointer. Drag it and let go to throw it; the throw
 * slows down at the throw resistance. Reduced motion holds the first frame.
 */

/** The design values for the Our Sponsors marquee. */
export const CARD_MARQUEE = {
  cardWidth: 0.21, // card width, as a share of the stage width
  gap: 0.012, // gap between cards, as a share of the stage width
  aspect: 1.25, // card height / card width (portrait; not set in the brief, chosen here)
  radius: 22, // corner radius in px (set in CSS to match)
  driftSpeed: 55, // px/s the row drifts to the left on its own
  scrollDrift: 0.9, // px the row moves per px the page scrolls
  scrollBoost: 1.1, // drift speed multiplier while the page is scrolling
  neighbourSpread: 1, // strongest push a neighbour gets, in card widths
  lift: 22, // px the hovered card rises
  scale: 1.07, // size of the hovered card
  throwResistance: 2500, // px/s² that slow a throw down
} as const;

const PAD = 40; // px of stage above and below the cards (room for the lift and scale)
const MAX_THROW = 6000; // px/s, the fastest a throw can start
const SPREAD_REACH = 2; // a neighbour is pushed by cards within this many slots

const mod = (a: number, n: number) => ((a % n) + n) % n;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const approach = (value: number, target: number, rate: number) => value + (target - value) * rate;

/**
 * Brings the cards inside `stage` (elements with `data-cm-card`) to life.
 * Returns a function that stops everything and removes every listener.
 */
export function mountCardMarquee(stage: HTMLElement, reduced: boolean): () => void {
  const cards = Array.from(stage.querySelectorAll<HTMLElement>("[data-cm-card]"));
  const n = cards.length;
  const doc = stage.ownerDocument;
  const win = doc.defaultView ?? window;
  const C = CARD_MARQUEE;

  if (!n) return () => {};

  let W = 1; // stage width, px
  let cardW = 1;
  let cardH = 1;
  let step = 1; // distance from one card's left edge to the next
  let loop = 1; // length of the whole row before it repeats

  let offset = 0; // where the row is, px
  let vel = 0; // px/s from the last throw, slows at the throw resistance
  let dragging = false;
  let dragX = 0;
  let samples: { t: number; x: number }[] = [];
  let lastScrollY = win.scrollY;
  let scrollingUntil = 0;
  let hovered = -1;
  let visible = true;
  let destroyed = false;
  let raf = 0;
  let last = 0;

  const lift = new Array<number>(n).fill(0);
  const scale = new Array<number>(n).fill(1);
  const spread = new Array<number>(n).fill(0);
  const drawX = new Array<number>(n).fill(0);

  function layout() {
    W = stage.clientWidth || 1;
    cardW = W * C.cardWidth;
    cardH = cardW * C.aspect;
    step = cardW + W * C.gap;
    loop = n * step;
    stage.style.height = `${cardH + PAD * 2}px`;
    for (const el of cards) {
      el.style.width = `${cardW}px`;
      el.style.height = `${cardH}px`;
      el.style.top = `${PAD}px`;
    }
  }

  /** Left edge of card `i` before hover spread, wrapped so the row loops. */
  function baseX(i: number) {
    let x = mod(i * step + offset, loop);
    if (x > W) x -= loop;
    return x;
  }

  /** Slots between card `i` and card `h`, the short way round the loop. */
  const slotDistance = (i: number, h: number) => mod(i - h + n / 2, n) - n / 2;

  /** Moves the eased values one step towards the current targets. */
  function update(dt: number, instant: boolean) {
    const k = instant ? 1 : 1 - Math.exp(-dt * 12);
    for (let i = 0; i < n; i++) {
      const isHover = i === hovered;
      let spreadTarget = 0;
      if (hovered >= 0 && !isHover) {
        const d = slotDistance(i, hovered);
        spreadTarget = Math.sign(d) * cardW * C.neighbourSpread * Math.max(0, 1 - Math.abs(d) / SPREAD_REACH);
      }
      spread[i] = instant ? spreadTarget : approach(spread[i], spreadTarget, k);
      lift[i] = instant ? (isHover ? C.lift : 0) : approach(lift[i], isHover ? C.lift : 0, k);
      scale[i] = instant ? (isHover ? C.scale : 1) : approach(scale[i], isHover ? C.scale : 1, k);
      drawX[i] = baseX(i) + spread[i];
    }
  }

  function paint() {
    for (let i = 0; i < n; i++) {
      cards[i].style.transform = `translate3d(${drawX[i].toFixed(2)}px, ${(-lift[i]).toFixed(2)}px, 0) scale(${scale[i].toFixed(4)})`;
      cards[i].style.zIndex = i === hovered ? "2" : "1";
    }
  }

  function frame(now: number) {
    raf = 0;
    if (destroyed) return;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    if (!dragging) {
      const boost = now < scrollingUntil ? C.scrollBoost : 1;
      const decay = C.throwResistance * dt;
      vel = Math.abs(vel) <= decay ? 0 : vel - Math.sign(vel) * decay;
      offset += (-C.driftSpeed * boost + vel) * dt;
    }
    offset = mod(offset, loop);
    update(dt, false);
    paint();
    raf = win.requestAnimationFrame(frame);
  }

  function wake() {
    if (reduced || destroyed || raf || !visible) return;
    last = 0;
    raf = win.requestAnimationFrame(frame);
  }

  /** Reduced motion: redraw the still frame at once, with no animation. */
  function still() {
    update(0, true);
    paint();
  }

  function onScroll() {
    const y = win.scrollY;
    offset -= (y - lastScrollY) * C.scrollDrift;
    lastScrollY = y;
    scrollingUntil = performance.now() + 160;
    wake();
  }

  function pointerPos(e: PointerEvent) {
    const r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  /** The card under the pointer, using the spread and lift it is drawn with. */
  function cardAt(x: number, y: number) {
    let best = -1;
    let bestDist = Infinity;
    for (let i = 0; i < n; i++) {
      const cx = drawX[i] + cardW / 2;
      const cy = PAD + cardH / 2 - lift[i];
      const hw = (cardW * scale[i]) / 2;
      const hh = (cardH * scale[i]) / 2;
      if (Math.abs(x - cx) <= hw && Math.abs(y - cy) <= hh && Math.abs(x - cx) < bestDist) {
        best = i;
        bestDist = Math.abs(x - cx);
      }
    }
    return best;
  }

  function onMove(e: PointerEvent) {
    const p = pointerPos(e);
    if (dragging) {
      offset += e.clientX - dragX;
      dragX = e.clientX;
      const t = performance.now();
      samples.push({ t, x: e.clientX });
      samples = samples.filter((s) => t - s.t < 120);
    }
    // Keep the last hovered card while the pointer is in a gap, so the spread
    // does not flicker as neighbours move out from under the pointer.
    const found = cardAt(p.x, p.y);
    if (found >= 0) hovered = found;
    if (reduced) still();
    wake();
  }

  function onLeave() {
    if (dragging) return;
    hovered = -1;
    if (reduced) still();
    wake();
  }

  function onDown(e: PointerEvent) {
    if (reduced || e.button !== 0) return;
    dragging = true;
    dragX = e.clientX;
    vel = 0;
    samples = [{ t: performance.now(), x: e.clientX }];
    stage.setPointerCapture(e.pointerId);
    stage.classList.add("is-dragging");
  }

  function onUp(e: PointerEvent) {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove("is-dragging");
    const t = performance.now();
    const first = samples.find((s) => t - s.t < 120);
    if (first && e.type === "pointerup") {
      const span = (t - first.t) / 1000;
      vel = clamp((e.clientX - first.x) / Math.max(span, 0.016), -MAX_THROW, MAX_THROW);
    } else {
      vel = 0;
    }
    samples = [];
    wake();
  }

  const ro = new ResizeObserver(() => {
    layout();
    if (reduced) still();
    else wake();
  });
  ro.observe(stage);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  io.observe(stage);

  stage.addEventListener("pointermove", onMove);
  stage.addEventListener("pointerleave", onLeave);
  stage.addEventListener("pointerdown", onDown);
  stage.addEventListener("pointerup", onUp);
  stage.addEventListener("pointercancel", onUp);
  if (!reduced) win.addEventListener("scroll", onScroll, { passive: true });

  layout();
  update(0, true);
  paint();
  wake();

  return () => {
    destroyed = true;
    if (raf) win.cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    stage.removeEventListener("pointermove", onMove);
    stage.removeEventListener("pointerleave", onLeave);
    stage.removeEventListener("pointerdown", onDown);
    stage.removeEventListener("pointerup", onUp);
    stage.removeEventListener("pointercancel", onUp);
    win.removeEventListener("scroll", onScroll);
    stage.classList.remove("is-dragging");
  };
}
