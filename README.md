# CHAJEE website — Phase 01 (visual frontend)

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion · self-hosted Manrope + Inter.

## Run

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # production build (server)
npm run build:preview  # static export to ./out (review build)
```

## Modes

`NEXT_PUBLIC_SITE_MODE` (see `.env.example`)

- `preview` (default): shows clearly marked placeholders (dashed yellow tags), unverified statistics, layout samples for Insights / case studies / portfolio, and demo states.
- `public`: hides every placeholder, unverified statistic, unapproved logo/portrait and empty CMS section automatically. Robots + noindex are relaxed only in this mode.

Publication flags live in `src/config/site.ts` (USD approval, bank details, live calendar, live orders, Insights).

## Where things live

| What | File |
| --- | --- |
| All prices (single source, LKR + independent USD) | `src/data/pricing.ts` |
| 16 services, categories, goals, deliverables, exclusions | `src/data/services.ts` |
| Business info, founder, stats, client brands, advantages | `src/data/business.ts` |
| FAQs, process, 90-day framework, goal recommendations, hero examples | `src/data/content.ts` |
| Articles, case studies, portfolio (empty until approved) | `src/data/editorial.ts` |

These files are shaped like the future CMS tables (Phase 02).

## Routes

`/`, `/services/`, `/services/[slug]/` (16), `/pricing/`, `/checkout/?item=…`, `/checkout/confirmation/`, `/book-a-meeting/?service=…&tier=…`, `/book-a-meeting/confirmation/`, `/request-a-quote/?service=…`, `/insights/`, `/insights/[slug]/`, `/case-studies/[slug]/`, `/privacy-policy/`, `/terms-and-conditions/`, `/refund-policy/`, `/sitemap.xml`, `/robots.txt`.

## Phase 01 limits

No payments, uploads, emails, calendar reservations or database writes happen. Checkout, booking and quote forms validate and show demo confirmations (stored in `sessionStorage` only).

## Deploy to Cloudflare

The repo is set up as a Cloudflare Worker with static assets (`wrangler.jsonc`).

- Build command: `npm run build:preview` (runs `scripts/postbuild.mjs`, which records inline-script hashes for the CSP) (review build: banner, placeholders, noindex). Switch to `STATIC_EXPORT=1 NEXT_PUBLIC_SITE_MODE=public npx next build` only when the site is approved for launch.
- Deploy command: `npx wrangler deploy` (serves `./out`)
- Node version comes from `.node-version` (22).
- The review build uses https://chajee.idlesfinx.workers.dev as its site URL (link previews, canonical). The public build defaults to https://www.chajee.lk.

### Security headers

`worker/index.js` serves `./out` and adds HSTS, a hash-based Content-Security-Policy (per page, from `worker/csp-manifest.json`), X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy and COOP. `*.workers.dev` responses also get `X-Robots-Tag: noindex`.
