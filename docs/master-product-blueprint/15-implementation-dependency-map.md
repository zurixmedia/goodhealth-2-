# 15 — Implementation Dependency Map

## Purpose

This document captures dependency order and independent domains for the GoodHealth implementation.

## Core dependency flow

Authentication
↓
Users / Profiles
↓
Role selection / Role-aware access
↓
Doctor / Patient domain
↓
Hospital / Provider relationships
↓
Availability / Calendar
↓
Appointments
↓
Messaging / Calls

## Patient dependency flow

Authentication
↓
Patient onboarding
↓
Subscription / Membership
↓
Payment method
↓
Appointment booking
↓
Appointment management
↓
Analytics / activity

## Doctor dependency flow

Authentication
↓
Hospital verification
↓
Availability
↓
Appointments
↓
Patient details
↓
Messaging / Calls

## Shared dependencies

- Notifications depend on user identity and event triggers
- Profile management depends on authenticated user and role
- Payment history depends on payment methods and subscription transactions
- Health information depends on patient onboarding and profile

## Independent domains

- Public website is independent of auth and can be built first
- Design system can be implemented early and shared across branches
- Shared backend services can be defined before role-specific UI
- Analytics dashboards depend on appointment and subscription data, but they are downstream features

## Parallel implementation opportunities

- Shared design system and component library
- Authentication and authorization infrastructure
- Core domain services for users, profiles, and notifications
- Doctor and patient vertical slices once shared domain foundations exist

## Suggested implementation order

1. Authentication and identity services
2. Core user/profile domain
3. Shared design system and UI primitives
4. Role selection and routing model
5. Patient onboarding and subscription foundation
6. Doctor verification, availability, and appointment workflow
7. Patient appointment booking and management
8. Messaging, calls, and notifications
9. Desktop shell variants and analytics views
10. Unresolved decision resolution and compliance validation
