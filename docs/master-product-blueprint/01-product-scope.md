# 01 — Product Scope

## Purpose

This document defines the confirmed scope of GoodHealth based on the supplied architecture package. It distinguishes what is established from what remains unresolved.

## Product mission

GoodHealth is a healthcare access platform for patients and doctors. It combines marketing, user onboarding, appointment booking, membership subscriptions, and healthcare communication.

## Confirmed scope

### Public surface

- Landing page
- About
- Contact
- Coverage/services
- Pricing
- FAQ
- Sign in / Sign up

### Authentication and onboarding

- Role selection (Patient vs Doctor)
- Sign in
- Create account
- Forgot password
- Verification code/OTP
- Reset password
- Hospital verification pending for doctors
- Patient subscription onboarding
- Patient health-information questionnaire

### Doctor capabilities

- Appointment summary/dashboard
- Appointment list and details
- Patient details
- Calendar/availability management
- Leave application
- Messaging and calls
- Notifications
- Profile settings
- Hospital association and verification status
- Security settings and login history
- Password management
- Delete account

### Patient capabilities

- Dashboard
- Appointment booking
- Upcoming appointments
- Appointment history
- Rescheduling/cancellation
- Subscription management
- Payment method and payment history
- Family membership
- Health-information onboarding
- Analytics/activity
- Profile/settings
- Notifications
- Password management
- Delete account

### Shared capabilities

- Authentication and identity
- Profile/account management
- Notifications
- Payments
- Terms/privacy acknowledgement

## Out-of-scope / unresolved

### Not confirmed by supplied sources

- Exact admin / operations branch and screens
- Detailed doctor desktop screens beyond the acknowledged branch
- Comprehensive patient mobile and desktop screen details beyond high-level state coverage
- Appointment cancellation and rescheduling policy specifics
- Payment provider and checkout infrastructure
- Identity provider, social sign-in, MFA rules
- Backend technology and data storage decisions
- Notification infrastructure and delivery mechanism
- Clinical record rules for messaging and call data
- Administrative workflows for verification and approvals

## Assumptions not made

The blueprint does not assume:

- a shared account can automatically support both doctor and patient roles
- that every patient can book without a membership
- that family members are separate authenticated accounts
- any specific payment or auth vendor
- a complete appointment lifecycle beyond the states shown

## Boundary rules

- Do not treat the product as four independent apps. Instead, use shared domain services and role-specific presentation.
- Do not make UI routes the source of authorization. Use identity, role, and permissions.
- Do not invent features without explicit source confirmation.
- Treat the supplied references as authoritative for visible states, screens, and workflows.
