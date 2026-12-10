# FastIO Website: Spec

Marketing site for FastIO (fastio.in). Dark "cyber studio" look: void black background with cyan #00F0FF and indigo #6366F1 accents, the colours of the logo. Fonts: Space Grotesk, IBM Plex Sans and JetBrains Mono. Built mobile-first, responsive web only (no PWA install). No auth and no database.

## Stack
React 18 + React Router 6 SPA + Vite + Tailwind 3 + framer-motion + @react-three/fiber. Express API runs as Vite middleware (server/index.ts).

## 3D layers
- `SpaceBackground` (client/components/three): a fixed starfield behind every page that drifts with scroll and leans toward the pointer. Mounted in App.tsx; `main` and the footer sit at z-10.
- `TiltCard`: 3D tilt that follows the mouse, used on service and work cards. Layered "depth plates" sit behind the ship console and the AI panel.
- REMOVED at the user's request: the hero 3D sphere (HeroThree) and the 3D service galaxy.

## Home layout
- Hero: a large headline with a rotating word (SaaS platforms / payroll engines / iGaming systems / AI copilots / real products), plus `ShipConsole`, a looping init → test → deploy terminal, and a stats strip.
- Services: filter tabs (All / Products / AI & Data / Infra & Web) with framer `layout` reflow. All 9 cards are the same size.
- Work: 3 cards of equal size. A horizontal snap rail you can swipe on mobile; a 3-column grid on lg.
- Every numeric stat uses `CountUp` (counts up from 0 when it scrolls into view and keeps any prefix/suffix) on Home, /services/:slug and /work/:slug.

## Routes
- `/`: hero, tech marquee, services explorer, AI & Data (layered glass stack), Process (sticky heading + timeline with a scroll-progress line), Work rail, About (count-up stats), Contact form
- `/services/:slug`: 9 services. `/work/:slug`: 3 case studies. `/contact`: project estimator + contact form. `*`: 404
- All content lives in `client/data/content.ts`. Estimator logic is in `client/lib/estimate.ts`.

## Project estimator (/contact)
Inputs: service chips (multi-select), complexity slider (MVP/Standard/Enterprise), urgency (Flexible/Standard/Fast-track), budget slider (6 tiers) with a ₹ INR / $ USD toggle (INR by default).
Output: the timeline range and team size only (no price), plus a note on whether the budget fits the scope (tight/good/generous). With no service selected, an empty-state message shows instead.
The estimate is attached to the contact form payload (`estimate`, of type `ProjectEstimate` in shared/api.ts) and is rendered in the business email.

## Source repo
Base: https://github.com/abhay-singhal/fastIo-extra (main @ 4fa7f85). The redesign was ported onto it, keeping the team's changes: GoDaddy SMTP (smtpout.secureserver.net) in server/routes/contact.ts and in the Vercel function api/contact.ts, "DataBase" in the marquee, and the footer email business@fastio.in. Both contact handlers inline `renderEstimate()`.

## API
- `GET /api/ping`
- `POST /api/contact` {name, email, company?, message, estimate?} → returns 400 when a field is missing or the email is invalid; sends mail with nodemailer (Gmail) to business@fastio.in

## Pod plumbing (preview)
The edge serves the app from port 3000 and sends `/api/*` to port 8001.
- `/app/frontend/package.json` hands `yarn dev` off to `pnpm dev`.
- `/app/backend/server.py` is a FastAPI reverse proxy from port 8001 to Express on port 3000.
- Vite uses `allowedHosts: true`, a watcher that ignores `.pnpm-store`, and PORT from the environment.
