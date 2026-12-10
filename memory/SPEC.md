# FastIO Website — Spec

Company marketing site for FastIO (fastio.in). Dark "cyber studio" identity (void black, cyan #00F0FF / indigo #6366F1, the colours of the logo). Fonts: Space Grotesk (headings), IBM Plex Sans (body), JetBrains Mono (overlines). Works on desktop and mobile in the browser (no PWA install).

## Stack
React 18 + React Router 6 SPA + Vite + Tailwind 3 + framer-motion + @react-three/fiber. Express API runs as Vite middleware (server/index.ts).

## Routes
- `/`: 3D hero (three.js reactor core, sparkles, mouse parallax), tech marquee, 9 clickable tilt service cards, AI & Data, Process, 3 clickable case-study cards, About stats, contact form
- `/services/:slug`: saas, payroll, igaming, games, ai, data, web, cloud, edtech-ai (shows metrics, overview, capabilities, stack, related case study, CTA)
- `/work/:slug`: fintech-payroll-suite, saas-analytics-platform, igaming-engine (shows stats, image, challenge, Approach/Outcome tabs, quote, CTA)
- `/contact`: dedicated contact page
- `*`: 404
All content lives in `client/data/content.ts`.

## API
- `GET /api/ping`
- `POST /api/contact` {name, email, company?, message} → 400 on missing fields or a bad email; sends email via nodemailer (Gmail) to business@fastio.in

## Pod plumbing (preview)
The preview edge serves the app from port 3000 and sends `/api/*` to port 8001.
- `/app/frontend/package.json` hands `yarn dev` off to `pnpm dev` at /app. Vite reads PORT=3000 and has `allowedHosts: true`.
- `/app/backend/server.py` is a FastAPI reverse proxy from port 8001 to the Express API on port 3000.
- No auth, no database.
