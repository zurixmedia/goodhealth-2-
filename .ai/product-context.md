# GoodHealth Product Context

## What am I building?

GoodHealth is a multi-role healthcare platform with public marketing and authenticated application branches for patients and doctors.

## Why am I building it?

To provide a coherent healthcare experience that supports appointment booking, membership management, profile management, and doctor-patient communication.

## Who can access it?

- Public visitors: access landing, about, contact, pricing, FAQ, and conversion CTAs.
- Patients: access authenticated patient workflows on mobile and desktop.
- Doctors: access authenticated doctor workflows on mobile and desktop.
- Admin/operations: not confirmed, may exist but no UI or workflows are defined.

## Major product branches

- Public website
- Authentication / onboarding
- Patient mobile
- Patient desktop
- Doctor mobile
- Doctor desktop
- Shared backend/domain services

## Key features

- Role selection during sign-up (Doctor vs Patient)
- Patient onboarding with subscription and health questionnaire
- Appointment booking, rescheduling, and cancellation for patients
- Doctor availability, leave, appointment dashboard, messaging, and calls
- Subscription plans including single and family memberships
- Profile and security settings
- Notifications and activity analytics

## What I should not build yet

- Admin/operations workflows
- Backend infrastructure decisions not confirmed by the source
- Database schema beyond conceptual domains
- Exact third-party provider integrations

## Sources of truth

- `docs/master-product-blueprint/00-master-product-blueprint.md`
- `docs/master-product-blueprint/01-product-scope.md`
- `goodhealth_product_architecture_v4/` source package
