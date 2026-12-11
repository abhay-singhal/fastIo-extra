# FastIO website

Marketing site for FastIO (https://fastio.in): React 18 SPA built with Vite, Tailwind 3 and framer-motion. The only backend is the contact form, which sends mail over SMTP.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:8080 (Express API runs inside the Vite dev server)
pnpm build      # static site in dist/spa
pnpm typecheck
```

Contact form mail needs `EMAIL_USER` and `EMAIL_PASSWORD` (GoDaddy SMTP) in `.env` locally and in the host's environment variables.

## Where things live

| Path | What |
| --- | --- |
| `client/data/content.ts` | All services and case studies. Add a case study here and it appears on the home page, its own `/work/:slug` page and related service pages. Also add its URL to `public/sitemap.xml`. |
| `client/pages/` | Home (`Index`), `ServiceDetail`, `WorkDetail`, `Contact`, `NotFound`. Pages other than Home are lazy-loaded. |
| `client/components/site/` | Site components (header, footer, starfield, estimator, contact form). |
| `client/components/ui/` | The few shadcn/Radix primitives in use: button, sheet, slider, tabs, sonner. |
| `client/lib/estimate.ts` | Project estimator logic. |
| `client/lib/seo.ts` | Per-route title, description and canonical tags. |
| `server/mailer.ts` | Contact-form email, shared by both deploy targets. |
| `server/` | Express app used in dev and by the Netlify function. |
| `api/` | Vercel serverless functions. |

## Deploy

- **Vercel**: `vercel.json` (build `pnpm build:client`, functions in `api/`).
- **Netlify**: `netlify.toml` (functions in `netlify/functions`).

Both serve `/assets/*` with a one-year immutable cache and fall back to `index.html` for client-side routes.
