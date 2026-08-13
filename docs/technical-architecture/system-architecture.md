# System Architecture

## Overview

GoodHealth is a multi-tenant aware healthcare platform supporting public marketing pages, role-based authenticated experiences for Patients and Doctors, and operational/admin functions.

High-level components:

- Frontend: Next.js app (Vercel) serving public and authenticated UI
- Backend API: Node.js service(s) (recommended: NestJS) for domain logic and integrations
- Database: PostgreSQL (primary data store)
- Object storage: AWS S3 (profile images, media)
- Third-party services: Stripe, SendGrid, Telehealth provider (TBD), Sentry
- Realtime: WebSocket layer (in-house) for notifications and messaging

## Deployment boundaries

- Frontend static assets and SSR on Vercel
- Backend API on a controlled environment (Render, AWS ECS/EKS, or similar)
- Database in a managed Postgres service accessible from backend only
- Storage and third-party secrets kept in secret management, not in repository

## Diagram (textual)

Public Clients (browser/mobile) -> Vercel (Next.js SSR & static) -> Next.js API routes / Backend API (internal) -> Backend Services -> Postgres / S3 / Third-party APIs

## Data flow notes

- All sensitive operations and secrets are executed server-side.
- Frontend uses `NEXT_PUBLIC_API_URL` to call backend endpoints.
- Telehealth signaling and media may flow through the managed provider; TURN/STUN considerations documented in `integrations-architecture.md`.

## Multi-region and HA

- Design for single-region deployment initially; production can adopt multi-region read replicas and cross-region failover.
- Use connection pooling and read replicas to scale read-heavy workloads.

## Non-functional requirements

- Latency: 200–500ms P95 for API calls in standard regions
- Availability: 99.9% target for critical user flows
- Security: PHI protection and encrypted transport

## Next steps for implementers

- Finalize backend hosting provider
- Provision Postgres and secret store for staging and production (deferred until owner signs off)
