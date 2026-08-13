# GoodHealth Architecture Context

## What am I building?

A clean product architecture for GoodHealth that separates public, authentication, patient, and doctor branches while sharing core domain logic.

## Primary architecture sources

- `docs/master-product-blueprint/00-master-product-blueprint.md`
- `docs/master-product-blueprint/04-information-architecture.md`
- `docs/master-product-blueprint/05-navigation-architecture.md`
- `docs/master-product-blueprint/08-domain-map.md`
- `docs/master-product-blueprint/15-implementation-dependency-map.md`

## Key architectural rules

- Do not treat routes as the source of truth for permissions.
- Enforce authorization at the backend by identity, role, and permission.
- Share domain services and API contracts across platforms.
- Reuse shared UI components and design tokens.
- Preserve role-specific workflows without duplicating business logic.

## Confirmed branches and hierarchy

- Public website: landing, about, contact, pricing, FAQ.
- Authentication: sign in, sign up, forgot password, verify code, reset password, verification pending.
- Patient: dashboard, appointments, subscriptions, analytics, profile.
- Doctor: dashboard, calendar, appointments, messages, calls, profile.

## Dependency flow

- Authentication
- Users / Profiles
- Role selection / Role-aware access
- Doctor / Patient domain
- Hospital / Provider relationships
- Availability / Calendar
- Appointments
- Messaging / Calls

## Unresolved architecture decisions

- Exact doctor desktop navigation and screens
- Exact patient mobile authenticated navigation
- Public `Book Now` behavior for unauthenticated users
- Multi-role account support
- Admin/operations presence
- Role-switching behavior
