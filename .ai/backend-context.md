# GoodHealth Backend Context

## Purpose

Define backend requirements and boundaries for GoodHealth development.

## What am I building?

A backend that provides authentication, user identity, role-aware authorization, appointments, subscriptions, notifications, messaging, calls, and hospital/provider data.

## Key backend rules

- Enforce server-side authorization by identity, role, and permissions.
- Keep business logic in services, not in UI components.
- Treat UI states as domain-driven states.
- Do not invent provider integrations or backend technology without confirmation.
- Secure storage of sensitive patient health data.

## Primary backend sources

- `docs/master-product-blueprint/12-data-and-backend-requirements.md`
- `docs/master-product-blueprint/08-domain-map.md`
- `docs/master-product-blueprint/09-state-and-business-rule-map.md`
- `docs/master-product-blueprint/02-user-roles-and-permissions.md`

## Confirmed API domains

- Authentication: sign in, sign up, forgot password, verify code, reset password, role enforcement, verification pending.
- Users and profiles: profile details, role metadata, login history, account deletion.
- Patients: health information, family membership, subscription status, appointments.
- Doctors: hospital association, availability, leave, appointment management.
- Hospitals/providers: searchable records, doctor verification.
- Appointments: creation, status updates, upcoming/history queries, rescheduling/cancellation.
- Subscriptions/memberships: plans, family membership, payment history.
- Payments: payment method management, transactions, checkout support.
- Notifications: delivery, status, settings.
- Messaging/calls: conversations, messages, call sessions.

## Unresolved backend decisions

- Exact database technology and schema.
- Identity/auth provider selection.
- Payment provider and billing integration.
- Video/call provider.
- Email/SMS provider.
- Hosting and deployment infrastructure.
- Audit logging and retention policies.
