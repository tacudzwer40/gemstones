# Aurelia — Gold & Gemstones Investment Platform

A premium, enterprise-grade platform for an international gold and gemstone investment company. The repository now includes a monorepo foundation covering the web storefront, a NestJS API, an Expo mobile shell, shared packages, database schema, Docker support, CI, and the requested documentation.

## Monorepo layout

- apps/web — Next.js 15 + Tailwind + luxury UI shell
- apps/api — NestJS API with Swagger and auth skeleton
- apps/mobile — Expo mobile starter
- packages/shared — shared TypeScript contracts
- prisma — Prisma schema for PostgreSQL
- docker-compose.yml — Postgres + Redis + API + Web services
- docs/ER_NOTES.md — normalized schema notes

## Included capabilities

- Luxury black/gold/emerald design system already present in the web app
- Auth API routes for register/login and Swagger docs at /docs
- Prisma schema for users, products, investments, posts/comments/likes, messages, analytics, and audit logs
- Docker Compose for Postgres and Redis plus web/api containers
- GitHub Actions CI workflow
- .env.example and setup docs

## Quick start

1. Install dependencies
   ```bash
   npm install
   ```
2. Start supporting services
   ```bash
   docker compose up -d db redis
   ```
3. Create your environment file
   ```bash
   cp .env.example .env
   ```
4. Start the web app
   ```bash
   npm run dev
   ```
5. Start the API
   ```bash
   npm run dev:api
   ```

## Notes

- The API currently provides a functional skeleton and is designed to be extended with Prisma-backed persistence next.
- The web app already features a polished luxury theme and admin portal route.
- The Prisma schema is prepared for normalization and future migrations.
