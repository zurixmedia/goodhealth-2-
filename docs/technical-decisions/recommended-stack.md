# GoodHealth Recommended Technical Stack

## Frontend

Framework: React + Next.js
Language: TypeScript
Routing: Next.js file-based routing (nested routes where required)
Styling: Tailwind CSS + semantic design tokens (or CSS Modules for isolated components)
Component architecture: Shared component library (`/components` + design tokens), role-aware composition
State management: React Context + hooks for local UI state
Server state: `@tanstack/react-query` (React Query)
Forms: React Hook Form
Validation: Zod
Testing: Jest + React Testing Library; E2E: Playwright or Cypress

WHY

- Next.js provides SSR/SSG for landing pages and good DX for previews on Vercel. TypeScript and React are widely supported and align with modern stacks. React Query + React Hook Form + Zod provide robust state and validation patterns compatible with the blueprint.

DECISION STATUS: RECOMMENDED

---

## Backend

Runtime: Node.js 18+
Language: TypeScript
Framework: NestJS (recommended) or Express with a modular structure
API: RESTful JSON API (versioned) — GraphQL could be added later if complex queries need optimization
Validation: Zod (or class-validator if NestJS class-based validation used)
Authentication: In-house JWT/session-based auth with role and permission middleware (AUTH_SECRET)
Authorization: Role-aware middleware + resource-ownership checks
Testing: Jest for unit and integration tests

WHY

- NestJS lends structure to a modular service architecture and plays well with TypeScript, which helps maintain the feature modules (auth, appointments, subscriptions, messaging, calls). REST is sufficient initially and simpler to reason about across teams.

DECISION STATUS: RECOMMENDED

---

## Database

Database: PostgreSQL (managed in production)
ORM: Prisma (TypeScript-first ORM)
Migration system: Prisma Migrate or an equivalent migration tool

WHY

- Relational DB required for transactional integrity. Prisma works well with TypeScript, easing type-safety across DB/client layers.

DECISION STATUS: RECOMMENDED

---

## Infrastructure / Services

Storage: AWS S3 (recommended) — for profile images and media
Email: SendGrid (recommended) — transactional email
Payments: Stripe (recommended) — subscriptions and saved payment methods
Messaging: In-house messaging built on backend + DB; realtime via WebSockets or server-sent events
Notifications: In-app via DB + websocket; email via SendGrid; SMS optional
Telehealth: Managed provider (Twilio Programmable Video recommended) — decision required
Monitoring / Error Tracking: Sentry (recommended)
Deployment: Frontend on Vercel; Backend on Render / AWS / DigitalOcean; CI via GitHub Actions

WHY

- These choices optimize for developer experience, privacy (in-house messaging), and production reliability. Managed providers reduce operational overhead for payments, email, and video.

DECISION STATUS: MIXED — many items RECOMMENDED, some NEED HUMAN DECISION (video, exact hosting)

---

## Security

- Server-only secrets in environment variables / secret store
- TLS everywhere (HTTPS)
- Encryption at rest for DB where available
- Audit logging for sensitive actions (health data access, deletions)
- Role-based access controls enforced server-side

DECISION STATUS: RECOMMENDED

---

## Next steps

- Owner confirms REQUIRED NOW items in `docs/technical-decisions/human-decisions-required.md`.
- Engineering finalizes technical architecture (Task 03) using these recommendations.
