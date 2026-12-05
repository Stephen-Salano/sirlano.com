---
title: TIZI
summary: An operations platform for sports academies. Admins, coaches and parents work from the same records, and fees go straight to each academy through Paystack.
highlights:
  - I built all of it, alone, from the product to payments, background jobs, monitoring and alerts.
  - Fees settle into each academy's own Paystack subaccount, through invoices, payment pages and a public shop. Every payment is verified and counted exactly once, even when a webhook arrives twice.
  - Coaches plan sessions, take attendance and pick match-day squads on a pitch view, one-handed on a phone.
  - Plans and add-ons decide what each academy can use, billed with overage per block of athletes.
status: live
visibility: private
role: Co-founder & CTO, sole developer
period: 2026 to now
stack: [Nuxt 4, TypeScript, PostgreSQL, Drizzle, Paystack, pg-boss, Cloudflare R2, Sentry]
live: https://tizi.software
featured: true
caseStudy: true
draft: true
order: 1
---

<!-- DRAFT by Claude from the TIZI repo docs (PRODUCT, architecture, payments, background jobs). The codebase is confidential: keep this at the level of architecture and decisions, with no table names, schema or code. Rewrite in your own words before setting draft: false. -->

## The problem

Youth sports academies often run on spreadsheets and WhatsApp groups. Fees, attendance and match results live in different places, and parents see only what someone remembers to send them.

TIZI puts the academy on one system. Admins, coaches and parents each see their part of the same records, and fees go straight to the academy through Paystack.

## My role

I co-founded TIZI and I'm its only developer. I built the product end to end: tenancy and auth, the admin console, coach and parent apps, payments, the shop, background jobs, monitoring and alerts, and the deploys.

## Architecture

One Nuxt 4 application: Vue in the browser, a Nitro API on the server and one Postgres database. Each academy gets its own subdomain, and every request is tied to one academy before anything else runs.

```mermaid
graph LR
  U[Admin, coach or parent] --> H[academy subdomain]
  H --> T[Resolve academy from Host]
  T --> A[Session + role check]
  A --> API[Nitro API]
  API --> DB[(Postgres)]
  PS[Paystack webhook] --> V[Verify + claim once]
  V --> DB
  DB --> W[Worker, pg-boss]
  W --> M[Email + alerts]
```

## Key decisions

::decision{chose="one Nuxt application" over="separate services"}
<!-- TODO(Stephen): confirm the reason in your words. -->
One codebase, one deploy and one database is what a single developer can build, run and debug quickly. The boundaries that matter, tenancy and roles, live in the server code, not in network hops.
::

::decision{chose="tenancy checked in the application" over="database row-level security"}
The academy is resolved from the request's host, but that lookup is never trusted on its own: every protected route also checks that the caller's session belongs to that academy, with roles read from the database rather than from anything the client sends. There's no service key that bypasses the checks, background jobs included.
::

::decision{chose="Paystack subaccounts" over="collecting fees centrally"}
Every academy gets its own Paystack subaccount, and parents' payments settle into it. Setting up an academy waits for Paystack to confirm the subaccount before the academy exists, so there's never an academy that can't be paid.
::

::decision{chose="a Postgres queue (pg-boss)" over="Redis"}
Background work (emails, reminders, scheduled jobs) is written to outbox tables in the same transaction as the change that caused it, and pg-boss drains them on a worker. One database to run, and the outbox stays the record of what was sent.
::

## Payments that are counted once

Webhooks arrive late, twice or out of order, so no webhook is trusted as-is. Each payment is re-verified with Paystack, then claimed under a row lock. A replay is a no-op, and a payment with the wrong amount, currency or subaccount is rejected. Links out to Paystack and back are checked on both ends, and starting a payment is rate-limited.

## Failure you can see

Queued work retries with backoff. Work that uses up its retries lands in a failed list the platform admin can retry from. A circuit breaker stops a mail outage from burning every queued email's retries, and a scheduled health check raises a Sentry alert when any queue has work overdue by more than 30 minutes.

## Trade-offs

- **The application is the security boundary.** Without row-level security, a missing check in a route is a real hole, so every route resolves the session and academy itself, and the checks are shared helpers rather than copied code.
- **One database for everything** keeps operations simple, at the cost of the queue and the app sharing a Postgres. The queue tables have a clean-up job and a growth plan for when they get large.

## Outcome

TIZI is live at tizi.software and has been demoed to a prospect academy. Academies get plans and add-ons, payments, a shop, session planning and match-day squads on a pitch view, with an admin console for the TIZI team.

## Lessons

<!-- TODO(Stephen): your lessons. Candidates from the docs: confirming with Paystack before writing; moving off Supabase to self-hosted auth on plain Postgres. -->

## What's next

<!-- TODO(Stephen): from the roadmap, what you're happy to say publicly. -->
