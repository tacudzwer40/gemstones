# Aurelia — Gold &amp; Gemstones Investment Platform

A premium, enterprise-grade platform for an international gold &amp; gemstone
investment company. This repository is being built in phases; the full product
brief lives in [`docs/PROJECT_BRIEF.md`](docs/PROJECT_BRIEF.md).

## Current status

**Phase 1 — Frontend foundation (this PR).** A luxury, fully responsive
marketing &amp; investor website built with Next.js.

Planned follow-up phases: NestJS backend + PostgreSQL, authentication,
community &amp; messaging, admin portals, mobile app (Expo), and DevOps.

## Monorepo layout

```
gemstones/
├─ apps/
│  └─ web/            # Next.js 16 luxury frontend (this phase)
├─ docs/
│  └─ PROJECT_BRIEF.md
└─ README.md
```

## Tech stack (web)

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** design system (obsidian / gold / silver / emerald)
- **Motion** (Framer Motion) for animations &amp; transitions
- **React Hook Form** + **Zod** for forms &amp; validation
- **TanStack Query** provider (ready for API integration)
- **lucide-react** icons

## Getting started

```bash
cd apps/web
npm install
npm run dev      # http://localhost:3000
```

Requires Node.js 20.19+ (Node 22 recommended).

Other scripts:

```bash
npm run build    # production build
npm run lint     # eslint
npm run start    # serve production build
```

## Pages implemented

Home, About (Story / Mission / Vision / Leadership), Our Mines, Products
(with category filter + detail pages), Investment (packages, request form),
Investor Relations, Certificates, Licenses, Gallery, News (with articles),
Community, FAQs, Contact, Privacy, Terms, Login, Register, Forgot Password,
and a User Dashboard shell.

## Design system

The luxury theme is defined in `apps/web/src/app/globals.css` using Tailwind v4
`@theme` tokens and custom utilities (`glass`, `glass-gold`, `text-gold-gradient`,
`gold-hairline`, `container-luxe`). Reusable primitives live in
`apps/web/src/components/ui`.

## SEO

Per-page metadata, Open Graph &amp; Twitter cards, JSON-LD organization data,
`sitemap.xml` and `robots.txt` are generated automatically.

## Notes

Forms currently simulate submission on the client (`console.info`) and are
ready to be wired to the REST API in the backend phase. Data is served from
typed mock modules in `apps/web/src/lib/data.ts`.
