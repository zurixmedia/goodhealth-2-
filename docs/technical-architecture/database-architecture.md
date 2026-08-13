# Database Architecture

## Summary

Primary datastore: PostgreSQL (LOCKED). Use Prisma as the TypeScript-first ORM and migration tool.

## Schema design principles

- Normalize core domain entities (users, profiles, appointments, subscriptions, messages)
- Use surrogate integer or UUID primary keys (prefer UUIDv4 for global uniqueness)
- Timestamping: `created_at`, `updated_at`, `deleted_at` (soft deletes where appropriate)
- Auditing: record actor and timestamp for sensitive changes

## Multi-tenancy and ownership

- Single database with tenant scoping via `organization_id` or `clinic_id` on relevant tables
- Row-level security (RLS) can be adopted for enhanced isolation in Postgres

## Indexing and performance

- Index by foreign keys and high-cardinality query fields (e.g., `user_id`, `appointment_time`)
- Use partial and compound indexes for common query patterns

## Migrations and migrations strategy

- Use Prisma Migrate for schema changes
- Keep migration files in `prisma/migrations` and run migrations via CI before deploys
- Use zero-downtime migration practices for production changes

## Backups and DR

- Configure automated daily backups and point-in-time recovery for production Postgres
- Test restores periodically

## Connection management

- Use a connection pooler (PgBouncer) for high-concurrency workloads
- Tune pool sizes according to backend instance counts and RPS

## Data privacy and PHI

- Encrypt sensitive columns at rest where feasible
- Minimize PHI exposure in logs and telemetry

## Seed and test data

- Provide safe, non-production seed data for local and CI environments
- Use fixtures for deterministic tests

## Next steps for implementers

- Create an initial schema RFC before writing migrations
- Decide on UUID vs integer PKs across domain tables and document it
