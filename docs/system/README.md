# GoodHealth System Architecture

## Purpose

This document describes the architecture of the GoodHealth platform as a multi-surface healthcare system. It aligns the source-of-truth product blueprint and technical architecture with the implemented engineering foundation.

## High-level architecture

Public experience -> authentication -> identity -> authorization -> application platform -> role-specific experiences -> domain services -> database and integrations

## Product structure

### Public

- marketing pages
- pricing and help content
- public conversion paths into authentication and onboarding
- no sensitive healthcare data

### Authentication and onboarding

- sign-in
- sign-up
- verification and password recovery
- role selection for Patient or Doctor
- server-side identity and session enforcement

### Patient branch

- patient application boundary
- future patient onboarding, records, subscriptions, appointments, and profile features
- protected by authenticated session and patient role checks

### Doctor branch

- doctor application boundary
- future availability, appointments, patient details, hospital verification, and communications
- protected by authenticated session and doctor role checks

## Device architecture

Mobile and desktop experiences are shared application branches with responsive layout behavior. They share:

- authentication and session logic
- authorization checks
- backend services
- database access
- domain logic

The architecture intentionally does not duplicate backend or database systems for mobile vs desktop.

## Route architecture

- / : public marketing landing page
- /pricing : public pricing
- /help : public help
- /auth/sign-in : public authentication entry
- /auth/sign-up : public onboarding entry
- /patient/\* : patient-only branch boundary
- /doctor/\* : doctor-only branch boundary
- /api/auth/\* : authentication API handlers
- protected APIs and server actions remain server-only

## Server/client boundary

- Server: auth, sessions, authorization, database access, secrets, validation, business logic
- Client: browser interaction, lightweight UI state, non-sensitive presentation

## Domain boundaries

- auth
- users
- profiles
- patients
- doctors
- hospitals
- appointments
- availability
- subscriptions
- notifications
- messaging
- telehealth
- billing
- integrations

The architecture supports these domains, but only the auth and authorization foundations are implemented in this task.

## Data access architecture

- Next.js server functions and route handlers call domain services
- domain services use Prisma as the single database boundary
- UI components never access Prisma directly

## Security rules

- sensitive operations remain server-side
- no secrets in client bundles
- no role self-assignment via API
- all access decisions are enforced on the server

## Future implementation notes

- Product screens and visual implementation will be added later from the approved design references.
- This task only establishes structure and enforcement boundaries.
