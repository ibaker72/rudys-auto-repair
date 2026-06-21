# Rudy's Auto Repair OS

A production-grade automotive business operating system — public marketing site,
appointment funnel, customer & vehicle CRM, repair-order management, customer
status portal, review generation, and a maintenance-reminder retention engine.

Built as a reusable **Tweak & Build** vertical product: every shop-specific
value lives in config, so the same codebase can power mechanic, transmission,
brake, tire, or fleet shops.

> **Runs out of the box.** With no Supabase/email/SMS keys, the app runs in
> **demo mode** against a built-in seed dataset so the entire platform is
> navigable immediately. Add environment variables to go live.

## Tech Stack

Next.js 14 (App Router) · TypeScript (strict) · Tailwind CSS · Supabase ·
Zod · Server Actions · Resend (email) · Twilio (SMS) · Stripe-ready architecture.

## Getting Started

```bash
npm install
cp .env.example .env.local   # optional — app runs without it
npm run dev                  # http://localhost:3000
```

Quality gates:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # next lint
npm run build       # next build
```

### Go live with a database

1. Create a Supabase project and run the SQL in `supabase/migrations/` (in order).
2. Fill the Supabase keys in `.env.local`.
3. Seed demo data (dev only): `node --env-file=.env.local node_modules/.bin/tsx scripts/seed.ts`

## Routes

| Public | Admin (`/admin`) | Customer |
|---|---|---|
| `/` Homepage | `/admin` Dashboard | `/status/[token]` Status portal |
| `/services` + `/services/[slug]` (11) | `/admin/appointments` | |
| `/areas/[slug]` (11 NJ towns) | `/admin/repair-orders` (Kanban) + `[id]` | |
| `/appointment` + `/thank-you` | `/admin/customers` + `[id]` | |
| `/contact` · `/about` | `/admin/vehicles` + `[id]` | |
| `/sitemap.xml` · `/robots.txt` | `/admin/reviews` · `/reminders` · `/settings` | |

## Architecture

- **`lib/business/`** — single source of truth (`rudys.ts`, `services.ts`,
  `areas.ts`). Public values override via `NEXT_PUBLIC_*` env vars.
- **`lib/data/`** — read layer with graceful Supabase → seed fallback, plus
  snake_case↔camelCase mappers.
- **`lib/notifications/`** — channel-agnostic email/SMS abstraction with a
  central template registry; optional deps imported dynamically.
- **`lib/integrations/autofivestar.ts`** — reputation integration stub that
  no-ops unless credentials are present.
- **`supabase/migrations/`** — multi-location schema (location_id everywhere),
  indexes, enums, triggers, and RLS.
- **`middleware.ts`** — shared-secret admin gate (open in dev when no token).

Designed for 3+ locations, 10,000+ customers, and 50,000+ repair orders.

## Database Tables

`locations`, `customers`, `vehicles`, `appointment_requests`, `repair_orders`,
`repair_order_items`, `status_updates`, `review_requests`,
`maintenance_reminders`, `maintenance_templates`, `lead_events`, `attachments`.

## Environment Variables

See `.env.example`. All optional — features activate as keys are added:
site URL, public contact, Supabase, Resend, Twilio, admin token, AutoFiveStar.

## Remaining Real Business Info Needed

Replace the placeholder phone (`(973) 555-0142`), email, Google Maps URL,
Google review URL, social links, hours, founding year, and geo coordinates in
`lib/business/rudys.ts` (or via env) with Rudy's real details. Add real
testimonials/photos and an OG image at `public/og/rudys-og.jpg`.
