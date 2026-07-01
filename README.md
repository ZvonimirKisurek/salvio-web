# salvio-web

Marketing site + app frontend for [salvo-backend](https://github.com/ZvonimirKisurek/salvo-backend).
Implements `docs/frontend/salvio-web-update-brief.md` from that repo: the
backend v0.3 integration (Part 1) and the CRO redesign spec (Part 2).

## Stack

Vite · React 18 · TypeScript · react-router. No CSS framework — the design
system lives in `src/styles/global.css` (one accent color reserved for CTAs,
one gray ramp, 8px spacing scale, type sizes 48/32/24/18/16/14, exactly two
button styles).

## Run it

```bash
npm install
cp .env.example .env   # set VITE_API_BASE_URL (default http://localhost:8000)
npm run dev            # http://localhost:5173 (already CORS-allowed by the backend)
```

`npm run build` type-checks and produces `dist/`.

## Pages

**Marketing** (DE/EN toggle, German copy is native, not translated filler):

- `/` — hero with real product UI, trust strip, 3-step how-it-works, proof,
  consensus-validation diagram, final CTA band
- `/product` — one section per pipeline stage with a real UI crop each
- `/pricing` — credit model + calculator (mirrors backend `app/config.py`
  costs), 3 tiers, FAQ
- `/contact` — 3-field demo form (tracks `demo_booked`)
- `/onboarding` — multi-step: account → offer → upload → auto-run first
  search (live WebSocket progress) → results + rating

**App** (`/app/…`):

- `search` — run discovery jobs, live progress, results with validated
  badges/data grades/social links, 5-star rating + per-company thumbs
  (feeds `POST /v1/jobs/{id}/feedback` so matching learns)
- `companies` — browse the shared knowledge base; every financial value has
  a "why do we believe this?" observations popover
- `upload` — lead-list upload with the extended German/English column set +
  downloadable CSV template
- `sources` — the 150-source DACH registry: filters, status chips, "sync
  registry", "run scrape now"
- `settings` — org ID (dev auth via `X-Org-Id`), e-mail, language

## Auth (dev)

The backend has no self-service signup yet: it authenticates with an
`X-Org-Id` header and the org must exist (seeded via `scripts/seed.py` on the
backend). Onboarding step 1 collects e-mail + org ID and validates the org
against `GET /v1/credits`.

## Analytics

Conversion events (`signup`, `upload_completed`, `first_search_completed`,
`feedback_submitted`, `demo_booked`) are pushed to `window.dataLayer`
(`src/lib/analytics.ts`) — GTM-compatible; wire your analytics tool there.

## Before launch (intentional placeholders)

- The Home testimonial and Contact "your contact" identity are placeholders —
  replace with a real, approved customer quote and a real photo/name.
- Growth-tier pricing (€199/mo) is a placeholder — confirm before publishing.
- The Contact form only tracks the event; wire the submit to your
  CRM/inbox (see TODO in `src/pages/Contact.tsx`).
