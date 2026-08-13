# Backend Architecture

## Summary

Backend provides RESTful APIs for domain services: authentication, users, appointments, messaging, payments, and integrations. Recommended framework: NestJS (modular, TypeScript-first). Express or Koa are acceptable alternatives if team prefers a lighter stack.

## Service boundaries

- `auth` service/module — user lifecycle, credential management, session/token issuance
- `users` service/module — profiles, roles, hospital verification
- `appointments` service/module — availability, booking, calendar synchronization
- `messaging` service/module — doctor-patient conversations, persistence, read/unread
- `telehealth` service/module — call session orchestration and integration with provider
- `billing` service/module — Stripe integration, invoices, subscriptions
- `notifications` service/module — in-app events and delivery
- `storage` module — integration adapters for S3 and signed uploads

## Inter-service communication

- Monolith with modular boundaries is acceptable initially; use internal service modules and shared libraries
- For scaling, extract high-traffic modules (messaging, telehealth) into isolated services communicating via small REST APIs or message queue

## API design

- Versioned REST API: `/api/v1/...`
- Standard response envelope and consistent error codes
- OpenAPI schema generation required for each release

## Data access

- Use Prisma as the ORM/DB client for Postgres
- Centralize DB connection pooling and transaction handling

## Background work

- Use job queue (BullMQ or similar) for emails, webhook handling, and heavy tasks

## Security

- Enforce authentication and authorization middleware on all endpoints
- Sanitize inputs and validate with Zod

## Observability

- Instrument endpoints with metrics and traces (OpenTelemetry)
- Structured logs in JSON for backend services

## Local dev

- Use nodemon or ts-node-dev for hot-reload
- Use a local Postgres instance or docker-compose for realistic testing

## Testing

- Unit: Jest
- Integration: Test containers or local DB for migration tests
- E2E: Playwright hitting test/staging environment

## Next steps for implementers

- Choose between monolith vs microservices before implementation
- Implement the auth module first (locked decision) and seed roles for dev environment
