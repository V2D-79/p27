// @ts-nocheck
// Noir Deck: the scroll-thrown picture deck used for the home page "Moments" section.
// Engine and styles are the supplied HorizonX code. Cards come from the `items` prop (see src/data/moments.ts).
import { useLayoutEffect, useRef } from "react";


const CSS = `
.nd-host{width:100%;height:100%}
.nd-root{position:relative;width:100%;height:100%;background:var(--nd-bg,#ffffff);--nd-length:7;--nd-view:100svh;--nd-side:60vmin;--nd-cy:52.4svh}
.nd-root[data-driver='self']{overflow-y:auto;overflow-x:hidden;scrollbar-width:none;-ms-overflow-style:none;overscroll-behavior:contain}
.nd-root[data-driver='self']::-webkit-scrollbar{display:none}
.nd-root[data-preview]{overflow:hidden}
.nd-root[data-driver='page']{height:auto}
.nd-root:focus-visible{outline:2px solid #8a867d;outline-offset:-4px}
.nd-track{position:relative;width:100%;height:calc((var(--nd-length) + 1) * var(--nd-view))}
.nd-sticky{position:sticky;top:0;width:100%;height:var(--nd-view);overflow:hidden;contain:strict;isolation:isolate;
background:radial-gradient(95% 75% at 24% 40%,rgb(255 255 255 / .055),transparent 70%),radial-gradient(80% 60% at 82% 70%,rgb(0 0 0 / calc(var(--nd-vignette,0) * .24)),transparent 75%),var(--nd-bg,#ffffff)}
.nd-sticky::before{content:'';position:absolute;inset:0;z-index:0;pointer-events:none;
background:radial-gradient(120% 95% at 50% 48%,transparent 38%,rgb(0 0 0 / var(--nd-vignette,0)) 100%)}
.nd-sticky::after{content:'';position:absolute;inset:0;z-index:0;pointer-events:none;opacity:var(--nd-grain,0);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .6 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");background-size:180px 180px;mix-blend-mode:soft-light}
.nd-deck{position:absolute;inset:0;z-index:1}
.nd-card{position:absolute;left:calc(50% - var(--nd-side) / 2);top:calc(var(--nd-cy) - var(--nd-side) / 2);width:var(--nd-side);height:var(--nd-side);margin:0;
overflow:hidden;border-radius:calc(var(--nd-side) * var(--nd-corner,.028));background:var(--nd-edge,#1f1e1b);transform-origin:50% 50%;will-change:transform,opacity;
box-shadow:0 calc(var(--nd-side) * .03) calc(var(--nd-side) * .09) rgb(0 0 0 / .22),0 0 0 1px rgb(0 0 0 / .08);backface-visibility:hidden}
.nd-card::after{content:'';position:absolute;inset:0;background:#0d0c0b;opacity:var(--nd-dim,0);pointer-events:none}
.nd-img{display:block;width:100%;height:100%;object-fit:cover;user-select:none;-webkit-user-select:none;pointer-events:none}
.nd-status{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0}
@media (prefers-reduced-motion: reduce){.nd-card{will-change:auto}}
`;

/** Colours for placeholder cards, used in turn. */
const PLACEHOLDER_EDGES = ["#2b2a28", "#fd7f49", "#7d7b77", "#f1efdf", "#7c8288", "#e4e5e0", "#b73201"];

export interface NoirDeckItem {
  src?: string;
  alt: string;
}

export interface NoirDeckProps {
  items: NoirDeckItem[];
}

export default function NoirDeck({ items }: NoirDeckProps) {
  const __root = useRef<HTMLDivElement>(null);
  // Stable key for the effect: the engine is rebuilt whenever the list changes.
  const itemsKey = JSON.stringify(items.map((i) => [i.src ?? "", i.alt]));
  const cards = items.map((item, i) => ({
    ...item,
    edge: PLACEHOLDER_EDGES[i % PLACEHOLDER_EDGES.length],
  }));

  useLayoutEffect(() => {
    if (!document.querySelector('style[data-noir-deck]')) {
      const tag = document.createElement('style');
      tag.setAttribute('data-noir-deck', '');
      tag.textContent = CSS;
      document.head.append(tag);
    }
    const __node = __root.current;
    const __q = (sel) => (__node.matches(sel) ? __node : __node.querySelector(sel));
    // Original HorizonX code. Card faces supplied for HorizonX. HorizonX Tools License.
    /**
     * Noir Deck engine: original HorizonX code, no dependencies.
     *
     * A square deck of picture cards on a dark stage. One scroll throws one
     * card: a wheel flick, a trackpad swipe, a touch swipe or an arrow key drops
     * the front card (it falls, grows and tilts to the left as it leaves the
     * bottom of the stage) while the card behind it slides forward and a new card
     * fades in at the back. The throw always plays in full at its own speed, the
     * rest of that gesture (a trackpad's inertia, a fast wheel spin) is swallowed,
     * and the next gesture throws the next card. Scrolling up brings the last
     * thrown card back the same way. The deck holds the scroll only while it has a
     * card to throw in that direction: past the last card the page scrolls on.
     *
     * Every card's pose is a pure function of one number, `p`, the position in the
     * deck (card `i` is at the front when p = i, modulo the card count), so the
     * same function draws a scroll, its reverse, the editor loop and the export.
     */

    const SCALE_STEP = 0.1;
    const LIFT = 0.066;
    const LIFT_EASE = 0.120001;
    const CARD_W = 0.661999;
    const CARD_H = 0.590001;
    const CENTRE_Y = 0.523999;
    const THROW_SCALE = 0.199999;
    const THROW_DRIFT = -0.0200001;
    const DIM_STEP = 0.0850001;
    /** Seconds a card rests at the front between two throws in the editor loop. */
    const HOLD = 0.75;

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const mod = (a, n) => ((a % n) + n) % n;
    const easeOutCubic = (x) => 1 - (1 - x) ** 3;
    const easeOutQuad = (x) => 1 - (1 - x) * (1 - x);

    /**
     * Where card `index` sits relative to the front when the deck is at `p`:
     * 0 at the front, 1 just behind it, and so on; between -1 and 0 while it is
     * being thrown. A thrown card wraps round to the back of the deck.
     */
    function relOf(index, p, n) {
      const rel = mod(index - p, n);
      return rel > n - 1 ? rel - n : rel;
    }

    /**
     * The visual depth of a card at `rel` >= 0. Cards move forward early in each
     * step (ease out), so the next card is almost in place while the thrown one
     * is still in the air, as on the recording.
     */
    function depthOf(rel) {
      const k = Math.floor(rel);
      const x = rel - k;
      return k + (1 - easeOutCubic(1 - x));
    }

    /** How far above the front card's top edge the top edge of a card at depth `d` sits, in card sides. */
    const liftAt = (d, spacing = 1) => LIFT * spacing * d * (1 - LIFT_EASE * (d - 1));

    /**
     * The pose of one card. `layout` is { side, cy, height } in CSS pixels;
     * `look` is { back, spacing, tilt }. Returns translate (x, y) in px from the
     * front position, scale, rotation in degrees (negative is anticlockwise),
     * opacity, the dimming over the picture and a stacking order.
     */
    function poseAt(rel, layout, look) {
      const { side, cy, height } = layout;
      const back = look.back;
      if (rel >= 0) {
        const d = depthOf(rel);
        const scale = 1 - SCALE_STEP * d;
        const y = ((scale - 1) * side) / 2 - liftAt(d, look.spacing) * side;
        return {
          x: 0,
          y,
          scale,
          rotate: 0,
          opacity: clamp(back + 1 - d, 0, 1),
          dim: DIM_STEP * Math.min(d, back + 1),
          z: 100 - Math.round(d * 10)
        };
      }
      const u = clamp(-rel, 0, 1);
      // Far enough to clear the bottom of the stage at full size and full turn.
      const exit = height - (cy - side / 2) + 0.249999 * side;
      return {
        x: THROW_DRIFT * side * u,
        y: exit * (0.3 * u + 0.700001 * u * u),
        scale: 1 + THROW_SCALE * easeOutCubic(u),
        rotate: -look.tilt * easeOutQuad(u),
        opacity: 1,
        dim: 0,
        z: 200
      };
    }

    /** The editor loop: rest, throw, rest... `t` in seconds, every pass identical. */
    function demoAt(t, duration, hold = HOLD) {
      const interval = hold + duration;
      const k = Math.floor(t / interval);
      return k + clamp((t - k * interval - hold) / duration, 0, 1);
    }

    /** Card side and deck centre for a stage of `width` x `height` at `size` percent. */
    function layoutFor(width, height, size) {
      const side = (size / 100) * Math.min(width, (height * CARD_H) / CARD_W);
      return { side, cy: height * CENTRE_Y, width, height };
    }

    /**
     * One frame of a throw from `p` towards the whole card `target`: one card per
     * throw time, and a queued second throw hurries the deck along.
     */
    function chaseStep(p, target, dt, duration) {
      const diff = target - p;
      if (Math.abs(diff) < 1e-4) return target;
      const rate = (1 + Math.max(0, Math.abs(diff) - 1) * 0.799999) / Math.max(duration, 0.0500001);
      const step = Math.min(Math.abs(diff), rate * Math.max(dt, 0));
      return p + Math.sign(diff) * step;
    }

    /** A gap in the wheel events longer than this (ms) ends a gesture. */
    const GESTURE_GAP = 160;
    /** At most this many throws wait behind the one in the air. */
    const MAX_QUEUE = 1;

    /**
     * Splits a stream of wheel deltas into gestures. A gesture is one flick of a
     * wheel (however many notches) or one trackpad swipe with its inertia. A new
     * gesture starts after a quiet gap, on a change of direction, or when a fresh
     * swipe lands on a dying inertia tail (the deltas jump back up after the
     * gesture has run for a while). `g` is the state, mutated; `t` in ms.
     */
    function wheelGesture(g, delta, t) {
      const abs = Math.abs(delta);
      const dir = Math.sign(delta);
      const fresh =
        !(t - g.last <= GESTURE_GAP) ||
        (dir !== 0 && dir !== g.dir && abs > 4) ||
        (t - g.start > 300 && abs > 20 && abs > 3 * g.prev);
      if (fresh) {
        g.start = t;
        g.used = false;
      }
      g.last = t;
      g.prev = abs;
      if (dir) g.dir = dir;
      return fresh;
    }

    const KEYS = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 };

    /**
     * Mount the deck on `.nd-root`, which holds `.nd-track` > `.nd-sticky` >
     * `.nd-deck` > `.nd-card` (one per picture, each with an `img`) and the
     * `.nd-status` live region.
     *
     * config: { count, driver: 'self' | 'page', size, back, spacing, tilt,
     *           duration (s), length (screens per card), labels: [...],
     *           demo (editor loop until a visitor scrolls), preview (catalogue card) }
     */
    function createNoirDeck(root, initial) {
      const doc = root.ownerDocument;
      const win = doc.defaultView || globalThis;
      const raf = (fn) => (win.requestAnimationFrame || globalThis.requestAnimationFrame)(fn);
      const caf = (id) => (win.cancelAnimationFrame || globalThis.cancelAnimationFrame)?.(id);
      const now = () => (win.performance || globalThis.performance).now();
      const track = root.querySelector('.nd-track');
      const sticky = root.querySelector('.nd-sticky');
      const status = root.querySelector('.nd-status');
      const reduced = typeof win.matchMedia === 'function' ? win.matchMedia('(prefers-reduced-motion: reduce)') : null;

      let config = { ...initial };
      let cards = [];
      let p = 0;
      let target = 0;
      let last = 0;
      let frame = 0;
      let destroyed = false;
      let demo = false;
      let demoStart = now();
      let started = false;
      let visible = true;
      let intersecting = true;
      let dirty = true;
      let layout = { side: 0, cy: 0, width: 0, height: 0 };
      let announced = -1;

      const isReduced = () => reduced?.matches === true;
      const locked = () => config.preview === true;
      const selfDriven = () => config.driver !== 'page';
      const count = () => cards.length;
      const back = () => clamp(Math.round(Number(config.back) || 0), 1, Math.max(1, count() - 2));
      const duration = () => clamp(Number(config.duration) || 0.650001, 0.0499999, 5);

      function collect() {
        cards = [...root.querySelectorAll('.nd-card')];
        let loaded = 0;
        const bump = () => { root.dataset.loaded = String(++loaded); };
        root.dataset.loaded = '0';
        for (const card of cards) {
          const img = card.querySelector('img');
          if (!img || (img.complete && img.naturalWidth > 0)) bump();
          else {
            img.addEventListener('load', bump, { once: true });
            img.addEventListener('error', bump, { once: true });
          }
        }
        dirty = true;
      }

      function measure() {
        // The editor box is its own scroller: one screen is the box, not the window.
        if (selfDriven()) root.style.setProperty('--nd-view', `${root.clientHeight || 1}px`);
        else root.style.removeProperty('--nd-view');
        const width = sticky.clientWidth || root.clientWidth || 1;
        const height = sticky.clientHeight || root.clientHeight || 1;
        layout = layoutFor(width, height, Number(config.size) || 66.2001);
        root.style.setProperty('--nd-side', `${layout.side.toFixed(2)}px`);
        root.style.setProperty('--nd-cy', `${layout.cy.toFixed(2)}px`);
        dirty = true;
      }

      function draw() {
        const n = count();
        if (!n) return;
        const look = { back: back(), spacing: Number(config.spacing) || 1, tilt: Number(config.tilt) || 0 };
        const front = mod(Math.round(p), n);
        for (let i = 0; i < n; i++) {
          const pose = poseAt(relOf(i, p, n), layout, look);
          const card = cards[i];
          card.style.transform =
            `translate3d(${pose.x.toFixed(2)}px,${pose.y.toFixed(2)}px,0) rotate(${pose.rotate.toFixed(3)}deg) scale(${pose.scale.toFixed(4)})`;
          card.style.opacity = pose.opacity.toFixed(3);
          card.style.zIndex = String(pose.z);
          card.style.setProperty('--nd-dim', pose.dim.toFixed(3));
          card.style.visibility = pose.opacity <= 0.000999999 ? 'hidden' : '';
          if (i === front) card.removeAttribute('aria-hidden');
          else card.setAttribute('aria-hidden', 'true');
        }
        root.dataset.position = p.toFixed(3);
        root.dataset.front = String(front);
        // A screen reader hears the new front card once the deck stops, never during a loop.
        if (!demo && !locked() && status && p === settle(target) && front !== announced) {
          if (announced !== -1) status.textContent = `Card ${front + 1} of ${n}${config.labels?.[front] ? `: ${config.labels[front]}` : ''}`;
          announced = front;
        }
        dirty = false;
      }

      function travel() {
        return Math.max(0, track.offsetHeight - sticky.clientHeight);
      }
      /** How far the track has scrolled past the top of the stage, in px (negative before it pins). */
      function offset() {
        return selfDriven() ? root.scrollTop : -track.getBoundingClientRect().top;
      }
      /** The scroll position that shows whole card `k`. */
      const offsetOf = (k) => (count() ? (k / count()) * travel() : 0);
      function scrollToOffset(px) {
        if (selfDriven()) root.scrollTop = px;
        else win.scrollTo?.({ top: (win.scrollY || 0) + (px - offset()), behavior: 'instant' });
      }
      /** The whole card the scroll position stands for (a scrollbar drag, a jump, a resize). */
      function scrollTarget() {
        const n = count();
        const room = travel();
        if (!room || !n) return 0;
        return Math.round(clamp(offset() / room, 0, 1) * n);
      }
      /** Reduced motion skips the flight: the deck shows the nearest whole card. */
      const settle = (value) => (isReduced() ? Math.round(value) : value);

      function tick(stamp) {
        frame = 0;
        if (destroyed) return;
        const t = typeof stamp === 'number' ? stamp : now();
        const dt = last ? Math.min((t - last) / 1000, 0.1) : 1 / 60;
        last = t;
        if (demo) {
          if (!visible) { last = 0; return; }
          p = target = demoAt((now() - demoStart) / 1000, duration());
          draw();
          frame = raf(tick);
          return;
        }
        const prev = p;
        p = isReduced() ? settle(target) : chaseStep(p, target, dt, duration());
        if (p !== prev || dirty) draw();
        if (p !== target) frame = raf(tick);
        else last = 0;
      }
      function wake() {
        if (!frame && !destroyed) frame = raf(tick);
      }

      // A visitor takes over from the editor loop: the deck keeps the card it was
      // showing (finishing a throw in the air) and the scroller jumps to match.
      function takeOver(event) {
        if (!demo || locked() || event?.isTrusted === false) return;
        demo = false;
        root.dataset.demo = 'false';
        const n = count();
        const k = mod(Math.round(p), n);
        // Shift by whole turns only, so nothing moves on screen.
        p -= Math.round(p) - k;
        target = k;
        if (selfDriven()) root.scrollTop = (k / n) * travel();
        dirty = true;
        wake();
      }
      function onScroll() {
        if (demo) return;
        target = scrollTarget();
        wake();
      }

      // One gesture, one card. Inside the pinned stage the deck owns the gesture
      // while it has a card to throw that way; at either end the page has it.
      const TOL = 2;
      const gesture = { last: -Infinity, start: 0, prev: 0, dir: 0, used: false };
      const inside = (off, room) => off >= -TOL && off <= room + TOL;
      const canThrow = (dir) => (dir > 0 ? target < count() : target > 0);
      function go(dir) {
        const next = clamp(target + dir, 0, count());
        if (next === target || Math.abs(next - p) > 1 + MAX_QUEUE) return;
        target = next;
        scrollToOffset(offsetOf(target));
        wake();
      }
      function onWheel(event) {
        if (locked() || demo || event.ctrlKey) return;
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? sticky.clientHeight || 800 : 1;
        const dy = Number(event.deltaY) || 0;
        if (!dy || Math.abs(Number(event.deltaX) || 0) > Math.abs(dy)) return;
        const delta = dy * unit;
        const dir = Math.sign(delta);
        const room = travel();
        if (!room || !count()) return;
        wheelGesture(gesture, delta, now());
        const off = offset();
        if (!inside(off, room)) {
          // On a page, a scroll that would run into the stage stops at its edge
          // instead, so no card is thrown by the run-up.
          const edge = dir > 0 ? 0 : room;
          if (!selfDriven() && (dir > 0 ? off < 0 && off + delta > 0 : off > room && off + delta < room)) {
            event.preventDefault();
            scrollToOffset(edge);
            gesture.used = true;
          }
          return;
        }
        if (gesture.used) {
          event.preventDefault();
          return;
        }
        if (!canThrow(dir)) return;
        event.preventDefault();
        gesture.used = true;
        go(dir);
      }
      let touch = null;
      function onTouchStart(event) {
        touch = event.touches?.length === 1 ? { y: event.touches[0].clientY, engaged: null, thrown: false } : null;
      }
      function onTouchMove(event) {
        if (!touch || locked() || demo || event.touches?.length !== 1) return;
        const dy = touch.y - event.touches[0].clientY;
        if (touch.engaged === null) {
          if (Math.abs(dy) < 6) return;
          touch.engaged = inside(offset(), travel()) && canThrow(Math.sign(dy));
        }
        if (!touch.engaged) return;
        if (event.cancelable) event.preventDefault();
        if (!touch.thrown && Math.abs(dy) > 30) {
          touch.thrown = true;
          go(Math.sign(dy));
        }
      }
      function onTouchEnd() {
        touch = null;
      }
      function onKey(event) {
        if (locked() || demo || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
        const el = event.target;
        if (el && (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(el.tagName || '') || el.isContentEditable)) return;
        const dir = KEYS[event.key] || (event.key === ' ' ? (event.shiftKey ? -1 : 1) : 0);
        if (!dir || !inside(offset(), travel()) || !canThrow(dir)) return;
        event.preventDefault();
        if (!event.repeat) go(dir);
      }
      function onResize() {
        measure();
        if (!demo) target = scrollTarget();
        draw();
        wake();
      }
      function onReduced() {
        apply(config);
      }
      function onVisibility() {
        visible = !doc.hidden && intersecting;
        if (visible) wake();
      }

      const scroller = () => (selfDriven() ? root : win);
      let bound = null;
      function bind() {
        const el = scroller();
        if (bound === el) return;
        unbind();
        el.addEventListener('scroll', onScroll, { passive: true });
        el.addEventListener('wheel', onWheel, { passive: false });
        el.addEventListener('touchstart', onTouchStart, { passive: true });
        el.addEventListener('touchmove', onTouchMove, { passive: false });
        el.addEventListener('touchend', onTouchEnd, { passive: true });
        el.addEventListener('touchcancel', onTouchEnd, { passive: true });
        el.addEventListener('keydown', onKey);
        bound = el;
      }
      function unbind() {
        bound?.removeEventListener('scroll', onScroll);
        bound?.removeEventListener('wheel', onWheel);
        bound?.removeEventListener('touchstart', onTouchStart);
        bound?.removeEventListener('touchmove', onTouchMove);
        bound?.removeEventListener('touchend', onTouchEnd);
        bound?.removeEventListener('touchcancel', onTouchEnd);
        bound?.removeEventListener('keydown', onKey);
        bound = null;
      }
      root.addEventListener('wheel', takeOver, { passive: true });
      root.addEventListener('touchstart', takeOver, { passive: true });
      root.addEventListener('pointerdown', takeOver, { passive: true });
      root.addEventListener('keydown', takeOver);
      win.addEventListener?.('resize', onResize);
      reduced?.addEventListener?.('change', onReduced);
      doc.addEventListener('visibilitychange', onVisibility);
      const observer = typeof win.ResizeObserver === 'function' ? new win.ResizeObserver(onResize) : null;
      observer?.observe(root);
      const io = typeof win.IntersectionObserver === 'function'
        ? new win.IntersectionObserver(([entry]) => { intersecting = entry.isIntersecting; onVisibility(); })
        : null;
      io?.observe(root);

      function apply(next) {
        config = { ...next };
        if (root.querySelectorAll('.nd-card').length !== cards.length || cards.some((c) => !c.isConnected)) collect();
        root.dataset.driver = selfDriven() ? 'self' : 'page';
        root.style.setProperty('--nd-length', String(Math.max(1, count()) * (Number(config.length) || 1)));
        // Catalogue previews always loop; the editor loops from the first mount
        // until a visitor scrolls, and later edits never restart it; exports never
        // loop. Reduced motion never loops.
        const wanted = !isReduced() && (locked() || config.demo === true);
        if (!wanted) demo = false;
        else if (locked() || !started) {
          if (!demo) demoStart = now();
          demo = true;
        }
        started = true;
        root.dataset.demo = String(demo);
        bind();
        measure();
        if (demo) p = target = demoAt((now() - demoStart) / 1000, duration());
        else {
          target = scrollTarget();
          if (isReduced()) p = settle(target);
          // A card count change can leave the deck past its new end.
          if (count() && Math.abs(p - target) > count()) p = target;
        }
        draw();
        root.dataset.ready = 'true';
        wake();
      }

      collect();
      apply(config);

      return {
        setConfig(next) { if (!destroyed) apply({ ...config, ...next }); },
        /** Rebuild after the card elements changed. */
        refresh() { if (!destroyed) { collect(); apply(config); } },
        /** Jump the deck to position `value` and stop the loop. */
        seek(value) {
          if (destroyed) return;
          demo = false;
          root.dataset.demo = 'false';
          p = target = Number(value) || 0;
          draw();
        },
        get position() { return p; },
        get target() { return target; },
        get demo() { return demo; },
        get cards() { return cards.length; },
        destroy() {
          destroyed = true;
          if (frame) caf(frame);
          frame = 0;
          unbind();
          root.removeEventListener('wheel', takeOver);
          root.removeEventListener('touchstart', takeOver);
          root.removeEventListener('pointerdown', takeOver);
          root.removeEventListener('keydown', takeOver);
          win.removeEventListener?.('resize', onResize);
          reduced?.removeEventListener?.('change', onReduced);
          doc.removeEventListener('visibilitychange', onVisibility);
          observer?.disconnect();
          io?.disconnect();
          delete root.dataset.ready;
        }
      };
    }
    const engine = createNoirDeck(__q('.nd-root'), {
      count: cards.length,
      labels: cards.map((c) => c.alt),
      driver: "page",
      size: 73,
      back: 2,
      spacing: 1,
      tilt: 7,
      duration: 0.649999,
      length: 0.5,
      demo: false,
      preview: false,
    });
    const dispose = () => { engine.destroy(); window.removeEventListener('pagehide', dispose); };
    window.addEventListener('pagehide', dispose, { once: true });
    return dispose;
  }, [itemsKey]);

  return (
    <div ref={__root} className="nd-host">
      <div
        className="nd-root"
        data-driver="page"
        style={{ "--nd-bg": "#ffffff", "--nd-vignette": "0.000", "--nd-grain": "0.000", "--nd-corner": "0.0280" }}
        role="region"
        aria-roledescription="card deck"
        aria-label={`A deck of ${cards.length} picture cards. Scroll to throw the front card and bring up the next.`}
      >
        <div className="nd-track">
          <div className="nd-sticky">
            <div className="nd-deck">
              {cards.map((c, i) => (
                <figure key={i} className="nd-card" style={{ "--nd-edge": c.edge }}>
                  {c.src ? (
                    <img className="nd-img" src={c.src} alt={c.alt} draggable={false} decoding="async" />
                  ) : (
                    <div className="nd-placeholder" role="img" aria-label={c.alt}>
                      <span>{i + 1}</span>
                    </div>
                  )}
                </figure>
              ))}
            </div>
            <p className="nd-status" aria-live="polite"></p>
          </div>
        </div>
      </div>
    </div>
  );
}
