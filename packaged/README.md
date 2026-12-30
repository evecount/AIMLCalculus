# AIMLCalculus Study Plan

Self-contained sell-once web app. Buyers preview Week 1 for free, then pay US$9 once for a printable PDF study plan and checklist CSV.

## What this product includes

- 10 units and 88 topics copied from `src/lib/syllabus.ts`
- Existing `academicStandard` and `engineersTranslation` text only
- 37 stored practice problems, attached where present
- 1 stored full lecture
- Deterministic sequencing, no AI generation, no accounts

## Local run

```bash
cd packaged
npm install
npm test
npm run dev
```

Open http://127.0.0.1:43123

## Payments

- Default live price: `price_1UsGpIJX7P4FcFtYwuQBoEc5` (US$9 USD one-time)
- Price is chosen server-side
- Checkout `mode` is `payment`
- Session metadata carries `orderId` only
- `/success?session_id=...` verifies the Checkout Session with the Stripe API and serves downloads immediately
- Webhook handler verifies the raw-body signature, is idempotent by event ID, checks amount/currency, and revokes downloads after a full refund

## Storage

1. Turso when `TURSO_DATABASE_URL` is set
2. Postgres when `DATABASE_URL` is set (published hosting)
3. Local SQLite file otherwise

## Environment

See `.env.example`. Never commit secrets.

Digital downloads are non-refundable once delivered, except in cases of technical error or duplicate charge—email gwen@evecount.com and we'll make it right.
