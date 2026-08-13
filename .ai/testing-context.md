# GoodHealth Testing Context

## Purpose

Provide testing guidance so future development is verified against the product architecture and UX expectations.

## What am I building?

A test strategy for GoodHealth features, flows, and states.

## Key testing rules

- Write tests for authentication, authorization, appointment transitions, and role restrictions.
- Verify loading, empty, error, and success states.
- Validate forms and input behavior.
- Write tests for shared components and responsive layouts.
- Do not declare a feature complete without testing.

## Primary testing sources

- `docs/master-product-blueprint/09-state-and-business-rule-map.md`
- `docs/master-product-blueprint/05-navigation-architecture.md`
- `docs/master-product-blueprint/11-design-system-architecture.md`
- `docs/master-product-blueprint/15-implementation-dependency-map.md`

## Confirmed test areas

- Authentication: sign in, sign up, forgot password, reset password.
- Role selection and onboarding branch behavior.
- Patient booking flows: search, selection, confirmation, success.
- Doctor availability and leave workflows.
- Subscription and payment method states.
- Profile editing and security settings.
- Navigation protection for patient vs doctor routes.
- Responsive behavior for mobile and desktop layouts.

## Unresolved test areas

- Exact doctor desktop interactions.
- Patient mobile authenticated navigation patterns.
- Payment provider and transaction flows.
- Notification delivery and messaging/call persistence.
