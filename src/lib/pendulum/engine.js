import * as THREE from "three";

/*
 * PENDULUM — the swinging hero.
 *
 * A glossy 3D tile with your logo hangs on a cord below a big headline and swings like a pendulum.
 * The cord is a wiper: on one side of it the question shows ("Need a gift?"), on the other the answer
 * ("We got you."). The question changes only while it's fully hidden behind the cord, so every change
 * you see is the cord crossing the words. Grab the tile and throw it; it swings from there and settles
 * back into its rhythm.
 *
 *   const hero = createPendulum(element, { questions, answer, colors, ... });
 *   hero.update({ answer: "Sorted." });   // change anything, live
 *   hero.destroy();
 *
 * The element holds the markup (see PendulumHero.tsx); this file only moves it.
 * The headline font is the element's CSS variable --pd-font.
 */

// Vite: the hero styles travel with the engine so the two can't drift apart.
// @ts-expect-error - CSS import handled by the Vite build
import "./pendulum.css";

export const DEFAULTS = {
  questions: [{ text: "Need a hand?", link: "" }], // each question can link somewhere while it's showing
  answer: "We got you.",
  answerLink: "#", // where the headline goes while the answer is showing
  colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
  wipe: false, // the cord also flips the background to colors.bg2
  speed: 1, // 0.5 slow … 1.8 quick
  tileScale: 1, // 0.7 … 1.5
  letters: "", // up to three letters on the tile when there's no logo
  logo: "", // a picture for the tile: a square PNG/SVG with a see-through background
  uppercase: true,
};

const norm = (qs) =>
  (qs || [])
    .map((q) => (typeof q === "string" ? { text: q, link: "" } : { text: q.text || "", link: q.link || "" }))
    .filter((q) => q.text.trim());

const shade = (hex, l) => {
  const c = new THREE.Color(hex);
  c.offsetHSL(0, 0, l);
  return `#${c.getHexString()}`;
};

const lum = (hex) => {
  const c = new THREE.Color(hex);
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
};

export function createPendulum(el, options = {}) {
  const o = { ...DEFAULTS, ...options, colors: { ...DEFAULTS.colors, ...(options.colors || {}) } };
  const $ = (sel) => el.querySelector(sel);

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const qLine = $(".pd-q");
  const aLine = $(".pd-a");
  const qText = $("[data-q]");
  const aText = $("[data-a]");
  const srText = $("[data-sr]");
  const cord = $(".pd-cord");
  const cordLine = cord.querySelector("line");
  const cordDot = cord.querySelector("circle");
  const shadow = $(".pd-shadow");
  const wipe = $(".pd-wipe");
  const grab = $(".pd-grab");
  const hit = $(".pd-hit");
  const canvas = $("canvas.pd-gl");

  let Q = []; // questions
  let qi = 0; // question index

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    el.classList.add("pd-still");
    return { update() {}, destroy() {} };
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -2000, 2000);

  // the little studio the tile reflects: a sphere and three planes of light
  const envScene = new THREE.Scene();
  const envSphere = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide }));
  envScene.add(envSphere);
  const envPlane = (w, h, pos, intensity) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(intensity), side: THREE.DoubleSide })
    );
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    envScene.add(m);
    return m;
  };
  envPlane(30, 10, [-10, 22, 16], 5);
  envPlane(6, 30, [24, 0, 10], 2.2);
  const envFloor = envPlane(40, 14, [0, -20, 10], 1.1);

  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null;

  scene.add(new THREE.AmbientLight(0xffffff, 1.2).translateX(-1).translateY(2).translateZ(3));

  // the tile: a rounded slab with a bevel, a face texture and a metal loop
  const tileShape = new THREE.Shape();
  tileShape.moveTo(-0.26, -0.5);
  tileShape.lineTo(0.26, -0.5);
  tileShape.quadraticCurveTo(0.5, -0.5, 0.5, -0.26);
  tileShape.lineTo(0.5, 0.26);
  tileShape.quadraticCurveTo(0.5, 0.5, 0.26, 0.5);
  tileShape.lineTo(-0.26, 0.5);
  tileShape.quadraticCurveTo(-0.5, 0.5, -0.5, 0.26);
  tileShape.lineTo(-0.5, -0.26);
  tileShape.quadraticCurveTo(-0.5, -0.5, -0.26, -0.5);
  const tileGeo = new THREE.ExtrudeGeometry(tileShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.07,
    bevelSegments: 8,
    curveSegments: 24,
  });
  tileGeo.translate(0, 0, -0.08);

  const tileMat = new THREE.MeshPhysicalMaterial({ roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.3 });

  const faceCanvas = document.createElement("canvas");
  faceCanvas.width = faceCanvas.height = 512;
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  faceTex.anisotropy = 8;

  const faceMat = new THREE.MeshPhysicalMaterial({
    map: faceTex,
    transparent: true,
    roughness: 0.35,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    emissive: 0xffffff,
    emissiveMap: faceTex,
    emissiveIntensity: 0.25,
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.86), faceMat);
  face.position.z = 0.155;

  const loopMat = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.6 });
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 12, 32), loopMat);
  loop.position.set(0, 0.6, 0);

  const tile = new THREE.Group();
  tile.add(new THREE.Mesh(tileGeo, tileMat), face, loop);
  scene.add(tile);

  const anchor = new THREE.Vector3(0, 0.67, 0); // where the cord meets the tile, in tile space

  // ---------- the face texture: logo, letters or a little orbit mark ----------
  let logoImg = null;
  let logoUrl = "";
  function drawFace() {
    const ctx = faceCanvas.getContext("2d");
    const { bg, paper } = o.colors;
    const letters = (o.letters || "").trim().slice(0, 3);
    ctx.clearRect(0, 0, 512, 512);
    if (logoImg) {
      const s = Math.min(360 / logoImg.width, 360 / logoImg.height);
      ctx.drawImage(logoImg, 256 - (logoImg.width * s) / 2, 256 - (logoImg.height * s) / 2, logoImg.width * s, logoImg.height * s);
    } else if (letters) {
      ctx.fillStyle = bg;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `900 ${letters.length > 2 ? 170 : letters.length > 1 ? 220 : 290}px ${
        getComputedStyle(el).getPropertyValue("--pd-font").trim() || "sans-serif"
      }`;
      ctx.fillText(letters, 256, 270);
    } else {
      ctx.strokeStyle = bg;
      ctx.lineWidth = 34;
      ctx.lineCap = "round";
      ctx.save();
      ctx.translate(256, 256);
      ctx.rotate(-0.5);
      ctx.beginPath();
      ctx.ellipse(0, 0, 150, 78, 0, 0.35, 2 * Math.PI - 0.35);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = paper;
      ctx.beginPath();
      ctx.arc(256, 256, 54, 0, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(370, 168, 26, 0, 2 * Math.PI);
      ctx.fill();
    }
    faceTex.needsUpdate = true;
  }

  // ---------- apply the options ----------
  function apply() {
    const { bg, bg2, ink, paper, tile: tileCol } = o.colors;
    const s = el.style;
    s.setProperty("--pd-bg", bg);
    s.setProperty("--pd-bg2", bg2);
    s.setProperty("--pd-ink", ink);
    s.setProperty("--pd-paper", paper);
    s.setProperty("--pd-tile", tileCol);
    s.setProperty("--pd-cord", shade(tileCol, -0.2));
    s.setProperty("--pd-qink", Math.abs(lum(paper) - lum(bg2)) > Math.abs(lum(bg) - lum(bg2)) ? paper : bg);
    el.classList.toggle("pd-wipe-on", !!o.wipe);
    el.classList.toggle("pd-upper", o.uppercase !== false);

    Q = norm(o.questions);
    if (!Q.length) Q = [{ text: "Need a hand?", link: "" }];
    qi %= Q.length;

    qText.textContent = Q[qi].text;
    aText.textContent = o.answer;
    if (srText) srText.textContent = `${Q.map((q) => q.text).join(" ")} ${o.answer}`;

    tileMat.color.set(tileCol);
    loopMat.color.set(shade(tileCol, -0.2));
    envSphere.material.color.set(bg).multiplyScalar(0.35);
    envFloor.material.color.set(bg).multiplyScalar(1.1);

    const rt = pmrem.fromScene(envScene, 0.03);
    scene.environment = rt.texture;
    if (envRT) envRT.dispose();
    envRT = rt;

    drawFace();

    // the logo loads lazily, then lands on the tile
    if (o.logo !== logoUrl) {
      logoUrl = o.logo;
      if (!o.logo) {
        logoImg = null;
        drawFace();
        return;
      }
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (logoUrl === o.logo) {
          logoImg = img;
          drawFace();
        }
      };
      img.onerror = () => {
        logoImg = null;
        drawFace();
      };
      img.src = o.logo;
    }

    measureCache = null;
  }

  // ---------- sizes ----------
  let W = 1; // element width
  let H = 1; // element height
  let mobile = false;
  const pivot = { x: 0, y: 0 };
  let cordLen = 0;
  let maxAngle = 0;
  let tileSize = 80;
  let measureCache = null;
  let shrink = 1;

  const textRect = (node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return range.getBoundingClientRect();
  };

  const calcTile = () => Math.min(mobile ? Math.min(0.18 * W, 76) : Math.min(Math.max(0.075 * W, 84), 136), 0.15 * H) * o.tileScale;
  const pivotY = () => -H * (mobile ? 2 : 1.1);

  // measure every question and the answer, so the swing can clear them all
  function measureLines() {
    const box = el.getBoundingClientRect();
    const keep = qText.textContent;
    let L = Infinity, R = -Infinity, T = Infinity, B = -Infinity;
    const add = (r) => {
      L = Math.min(L, r.left - box.left);
      R = Math.max(R, r.right - box.left);
      T = Math.min(T, r.top - box.top);
      B = Math.max(B, r.bottom - box.top);
    };
    for (const q of Q) {
      qText.textContent = q.text;
      add(textRect(qText));
    }
    qText.textContent = keep;
    add(textRect(aText));
    measureCache = { l: L, r: R, t: T, b: B };
  }

  function resize() {
    W = el.clientWidth;
    H = el.clientHeight;
    mobile = W < 700;
    measureCache = null;
    renderer.setSize(W, H, false);
    camera.left = 0;
    camera.right = W;
    camera.top = 0;
    camera.bottom = -H;
    camera.updateProjectionMatrix();
    cord.setAttribute("viewBox", `0 0 ${W} ${H}`);
    layout(true);
  }

  // how long the cord is and how far it swings, tuned so the tile clears the words
  function layout(first) {
    tileSize = calcTile();
    const m = (() => {
      if (measureCache) return measureCache;
      shrink = 1;
      el.style.setProperty("--pd-shrink", 1);
      for (let k = 0; k < 6; k++) {
        measureLines();
        const size = calcTile();
        const py = pivotY();
        const drop = measureCache.b + 1.05 * size - py;
        const atEdge = Math.atan((Math.max(W / 2 - measureCache.l, measureCache.r - W / 2) + (mobile ? 12 : 26)) / (measureCache.t - py));
        const atTile = Math.asin(Math.min(0.98, (W / 2 - size * (mobile ? 0.5 : 0.75)) / drop));
        const foot = $(".pd-foot");
        const footTop = foot ? foot.getBoundingClientRect().top - el.getBoundingClientRect().top - 10 : H - 10;
        const overFoot = measureCache.b + 1.75 * size;
        if (atEdge <= atTile && overFoot <= footTop) break;
        const cEdge = atEdge > atTile ? Math.tan(atTile) / Math.tan(atEdge) : 1;
        const cFoot = overFoot > footTop ? Math.max(0.5, (footTop - 1.75 * size - measureCache.t) / Math.max(1, measureCache.b - measureCache.t)) : 1;
        shrink = Math.max(0.5, shrink * Math.max(0.6, Math.min(cEdge, cFoot)) * 0.99);
        el.style.setProperty("--pd-shrink", shrink);
        if (shrink <= 0.5) {
          measureLines();
          break;
        }
      }
      return measureCache;
    })();

    pivot.x = W / 2;
    pivot.y = pivotY();

    let drop = m.b + 1.05 * tileSize - pivot.y;
    let angle = Math.atan((Math.max(W / 2 - m.l, m.r - W / 2) + (mobile ? 12 : 26)) / (m.t - pivot.y));
    angle = Math.min(angle, Math.asin(Math.min(0.98, (W / 2 - tileSize * (mobile ? 0.5 : 0.75)) / drop)));
    cordLen = first || !cordLen ? drop : cordLen + (drop - cordLen) * 0.15;
    maxAngle = first || !maxAngle ? angle : maxAngle + (angle - maxAngle) * 0.15;
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(el);

  const onFonts = () => {
    measureCache = null;
    drawFace();
  };
  document.fonts?.addEventListener?.("loadingdone", onFonts);

  // ---------- the swing ----------
  let phase = 0; // where it is in its rhythm
  let offset = 0; // how far the last throw pushed it
  let vel = 0; // how fast it's still moving from that
  let theta = 0; // the angle right now
  let omega = 0; // how fast the angle is changing
  let lastDir = 1; // which way it was going, so the question flips once per crossing
  let drag = null; // the visitor's hand
  let samples = []; // recent angles, to throw from

  // one side of the cord shows the question, the other the answer
  function clipPath(nx, ny, flip) {
    const pts = [
      [0, 0],
      [W, 0],
      [W, H],
      [0, H],
    ];
    const out = [];
    const px = pivot.x;
    const py = pivot.y;
    const side = (x, y) => (nx * (y - py) - ny * (x - px)) * (flip ? -1 : 1);
    for (let i = 0; i < 4; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % 4];
      const sa = side(a[0], a[1]);
      const sb = side(b[0], b[1]);
      if (sa >= 0) out.push(a);
      if (sa >= 0 !== sb >= 0) {
        const t = sa / (sa - sb);
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    return out.length ? `polygon(${out.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})` : "polygon(0 0,0 0,0 0)";
  }

  const onDown = (e) => {
    drag = { theta };
    samples = [];
    grab.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (!drag) return;
    const box = el.getBoundingClientRect();
    const p = { x: e.clientX - box.left, y: e.clientY - box.top };
    drag.theta = Math.atan2(p.x - pivot.x, p.y - pivot.y);
    samples.push({ t: performance.now(), a: drag.theta });
    if (samples.length > 6) samples.shift();
  };
  const onUp = () => {
    if (!drag) return;
    const v =
      samples.length > 1
        ? (samples[samples.length - 1].a - samples[0].a) / Math.max(0.016, (samples[samples.length - 1].t - samples[0].t) / 1000)
        : 0;
    drag = null;
    vel = Math.max(-6, Math.min(6, v));
  };
  grab.addEventListener("pointerdown", onDown);
  grab.addEventListener("pointermove", onMove);
  grab.addEventListener("pointerup", onUp);
  grab.addEventListener("pointercancel", onUp);

  let visible = true;
  let raf = 0;
  let lastT = 0;
  let running = true;
  let lastHref = "";

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !raf && running) {
      lastT = performance.now();
      raf = requestAnimationFrame(frame);
    }
  });

  function frame(t) {
    raf = 0;
    if (!visible || !running) return;
    const dt = Math.min(0.033, (t - lastT) / 1000);
    lastT = t;
    layout(false);

    phase += (2 * Math.PI * dt) / (3.4 / o.speed);
    const base = reduced ? maxAngle : maxAngle * Math.sin(phase);
    if (drag) {
      offset = drag.theta - base;
      vel = 0;
    } else {
      vel += (-7 * offset - 1.1 * vel) * dt; // a spring pulls it back into rhythm
      offset += vel * dt;
    }
    const prev = theta;
    theta = Math.max(-1.2, Math.min(1.2, base + offset));
    omega = (theta - prev) / Math.max(1e-4, dt);

    // hang the tile from the pivot
    const tx = pivot.x + Math.sin(theta) * cordLen;
    const ty = pivot.y + Math.cos(theta) * cordLen;
    tile.position.set(tx, -ty, 0);
    tile.scale.setScalar(tileSize);
    tile.rotation.set(0.1 + 0.03 * omega, -(0.45 * theta) + 0.08 * omega, theta);
    tile.updateMatrixWorld();

    // the cord follows the tile
    const world = anchor.clone().applyMatrix4(tile.matrixWorld);
    const ax = world.x;
    const ay = -world.y;
    cordLine.setAttribute("x1", pivot.x);
    cordLine.setAttribute("y1", pivot.y);
    cordLine.setAttribute("x2", ax);
    cordLine.setAttribute("y2", ay);
    cordDot.setAttribute("cx", ax);
    cordDot.setAttribute("cy", ay);

    // wipe the words with the cord
    const len = Math.hypot(ax - pivot.x, ay - pivot.y) || 1;
    const nx = (ax - pivot.x) / len;
    const ny = (ay - pivot.y) / len;
    const qClip = clipPath(nx, ny, true);
    qLine.style.clipPath = qClip;
    aLine.style.clipPath = clipPath(nx, ny, false);
    wipe.style.clipPath = o.wipe ? qClip : "";

    // the next question lands while the cord hides it
    const dir = Math.sign(omega);
    if (dir < 0 && lastDir > 0 && theta > 0.55 * maxAngle && !drag && Q.length > 1) {
      qi = (qi + 1) % Q.length;
      qText.textContent = Q[qi].text;
    }
    if (dir) lastDir = dir;

    // the headline links to the question's page while it asks, the answer's page while it answers
    const href = (theta < 0 && Q[qi].link) || o.answerLink || "#";
    if (href !== lastHref) {
      hit.setAttribute("href", href);
      lastHref = href;
    }
    hit.setAttribute("aria-label", theta < 0 ? Q[qi].text : o.answer);

    shadow.style.width = shadow.style.height = `${1.1 * tileSize}px`;
    shadow.style.transform = `translate(${tx - 0.27 * tileSize}px, ${ty - 0.13 * tileSize}px) rotate(${theta}rad)`;
    grab.style.width = grab.style.height = `${1.3 * tileSize}px`;
    grab.style.transform = `translate(${tx - 0.65 * tileSize}px, ${ty - 0.65 * tileSize}px)`;

    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }

  io.observe(el);
  apply();
  resize();
  el.classList.add("pd-on");
  document.fonts?.ready.then(() => {
    if (running) {
      onFonts();
      resize();
    }
  });
  raf = requestAnimationFrame(frame);

  return {
    update(patch = {}) {
      const newQuestions = patch.questions !== undefined;
      Object.assign(o, patch);
      if (patch.colors) o.colors = { ...o.colors, ...patch.colors };
      if (newQuestions) qi = 0;
      apply();
      resize();
    },
    destroy() {
      running = false;
      el.classList.remove("pd-on");
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.fonts?.removeEventListener?.("loadingdone", onFonts);
      grab.removeEventListener("pointerdown", onDown);
      grab.removeEventListener("pointermove", onMove);
      grab.removeEventListener("pointerup", onUp);
      grab.removeEventListener("pointercancel", onUp);
      tileGeo.dispose();
      tileMat.dispose();
      faceMat.dispose();
      faceTex.dispose();
      loopMat.dispose();
      if (envRT) envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
