# GoodHealth Technical Architecture

This folder contains the canonical technical blueprint for GoodHealth. It is a source-of-truth for implementation agents and engineering teams preparing to build the system.

Files:

- `system-architecture.md` — high-level system diagrams and deployment boundaries
- `frontend-architecture.md` — Next.js application structure, routing, and patterns
- `backend-architecture.md` — service layout, recommended frameworks and module boundaries
- `database-architecture.md` — schema, tenancy, migrations, backups
- `authentication-architecture.md` — in-house authentication design (LOCKED decision)
- `authorization-architecture.md` — roles, permissions, resource policies
- `api-architecture.md` — API contract patterns, versioning, error handling
- `domain-architecture.md` — domain model and bounded contexts
- `integrations-architecture.md` — external services and integration patterns
- `security-architecture.md` — data classification, PHI handling, threat model
- `environment-architecture.md` — env tiers, variable naming, secrets handling
- `testing-architecture.md` — testing strategy and test data guidelines
- `deployment-architecture.md` — CI/CD flow, preview deploys, production rollout
- `observability-architecture.md` — logging, metrics, tracing, alerts
- `mobile-and-responsive-architecture.md` — breakpoints, navigation patterns, platform differences
- `architecture-decisions.md` — concise record of locked and pending architectural decisions

CONFIRMED / LOCKED DECISIONS

- Database: PostgreSQL
- Frontend: Next.js
- Frontend hosting: Vercel
- Authentication approach: GoodHealth-owned / In-house

Guidance

- Do not implement code from these docs; use them to plan and implement in a later task.
- When a section references a human decision, link to `docs/technical-decisions/human-decisions-required.md` for the authoritative list.
