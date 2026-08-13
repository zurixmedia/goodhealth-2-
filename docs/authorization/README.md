# GoodHealth Authorization Architecture

## Purpose

This document defines the server-side authorization foundation for GoodHealth. It focuses on the boundary between identity and authorization, and preserves the approved GoodHealth architecture without inventing user or product flows.

## Core rule

Authentication answers: "Who is this user?"
Authorization answers: "What is this user allowed to access or perform?"

The client must never be treated as authoritative for role, status, permissions, or ownership.

## Confirmed GoodHealth roles

The architecture currently supports the following confirmed role model:

- Patient
- Doctor
- Public visitor (not a logged-in identity)
- Authenticated user (session-backed identity without a role claim)

The exercise is intentionally limited to the role model that the product blueprint confirms. The platform does not yet define additional operational or administrative roles as first-class authorization targets in this task.

## Role assignment policy

- Roles are assigned only through controlled server-side mechanisms.
- Users do not self-assign privileged roles through public APIs.
- Role assignment remains distinct from account verification and onboarding flows.
- A user may be authenticated without being active in a role-specific branch.

## Status vs role

GoodHealth treats account state and role as separate concepts:

- User status tracks account state such as ACTIVE, INACTIVE, SUSPENDED, or PENDING_VERIFICATION.
- Doctor verification state tracks doctor-specific approval or pending status.
- Role indicates whether the user belongs to the Patient or Doctor branch.

Authorization code must check role, status, and resource ownership separately.

## Centralized authorization service

The server-side authorization layer lives in `lib/authorization.ts` and provides utilities for:

- authenticated-user checks
- role checks
- one-of-many role checks
- active-account checks
- resource ownership checks
- organization membership checks (future-proofed)
- route-boundary classification

## Protected route boundaries

The authorization foundation distinguishes the following boundaries:

- Public: marketing and public auth entry points
- Authenticated: any valid session
- Patient: patient-only workflows
- Doctor: doctor-only workflows

These boundaries are classification helpers; they are not final product screens.

## Server enforcement

All authorization checks must occur on the server. Route and API protection must verify the current session before evaluating role or resource access.

## Client trust boundary

UI role flags are only convenience state for rendering. They are never the source of truth for access decisions.

## Resource ownership and privacy

Authorization must check the actual resource owner or relationship before allowing access. A user with a valid session is not automatically allowed to view another user’s resource simply because the route contains an ID.

## Future extension

This foundation is intentionally narrow and safe. It leaves room for later role-aware routes, organization-scoped membership checks, and permission-based policy layers without changing the current secure model.
