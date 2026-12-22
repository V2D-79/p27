# Pioneer 2027 — Website Skeleton

A complete, placeholder-based festival website skeleton with the **Pendulum swinging 3D hero**
(Three.js tile on a cord — exact original engine, untouched) and a warm coral / sand / deep-teal
theme derived from the pendulum's palette.

## Stack
React 18 · TypeScript · Vite · React Router DOM · Framer Motion · Lucide React · Three.js (pendulum only)

## Run
```bash
npm install
npm run dev      # → http://localhost:5173
npm run build    # production build (type-checks first)
```

## Pages
| Route | Page |
|---|---|
| `/` | Home — pendulum hero, info cards, prize pool, poster, sponsors marquee, gallery |
| `/events` | Events listing with All / Central / Departmental filtering |
| `/events/:eventId` | Dynamic event details (prizes, rules, registration, coordinators) |
| `/sponsors` | Featured + partner sponsors |
| `/team` | Team with category filtering |
| `/about` | About, mission/vision panels, animated statistics |
| `/contact` | Contact cards, validated form (frontend only), FAQ accordion |
| `*` | 404 |

## The pendulum hero
- Engine: `src/lib/pendulum/engine.js` (faithful reconstruction of the original — all tuning numbers intact)
- Styles: `src/lib/pendulum/pendulum.css` (exact original CSS)
- React wrapper: `src/components/home/PendulumHero.tsx` (exact original DOM structure)
- Words / colours / links: `src/data/site.ts`

Grab the tile with the mouse and throw it — it swings back into rhythm.

## Theme
CSS variables at the top of `src/index.css`:
pendulum coral `#ff6a2b` (hero) · sand `#f1e6d7` (page bg) · deep brown `#3a1306` (ink)
coral accent `#e85d3f` · soft orange `#f4a261` · deep teal `#264653`
Change once, whole site follows.

## Content rules
Every text is a `[Placeholder]` and every image area is a designed placeholder box —
no real names, logos, dates or images anywhere. No backend is connected; the contact
form validates on the frontend only.
