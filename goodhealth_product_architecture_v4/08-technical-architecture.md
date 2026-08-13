# 08 — Technical Architecture

## Goal

Create a maintainable multi-role application rather than a collection of generated screens.

## Recommended high-level structure

```text
                    Client Applications
                 ┌──────────┬──────────┐
                 │ Web      │ Mobile*  │
                 └────┬─────┴────┬─────┘
                      │           │
                 Shared domain/API contracts
                      │
                 Application backend
                      │
        ┌─────────────┼─────────────┐
        │             │             │
     Identity      Healthcare    Communication
     /Auth         workflows      /Calls
        │             │             │
        └─────────────┼─────────────┘
                      │
                   Database
```

`*` The exact mobile technology is a product/engineering decision.

## Frontend principles

Use:
- route-level pages/screens
- feature modules
- shared UI components
- shared domain types
- server state separated from local UI state
- form validation
- explicit loading/error/empty states
- role-aware navigation

Avoid:
- giant page components
- duplicated business logic
- role-specific copies of identical UI primitives
- API calls scattered throughout visual components
- hard-coded fake data as the permanent data layer

## Suggested frontend organization

```text
src/
├── app/
│   ├── routes/
│   └── layouts/
├── features/
│   ├── auth/
│   ├── appointments/
│   ├── patients/
│   ├── availability/
│   ├── leave/
│   ├── messaging/
│   ├── calls/
│   ├── notifications/
│   ├── profile/
│   └── membership/
├── components/
│   ├── ui/
│   └── shared/
├── domain/
│   ├── users/
│   ├── appointments/
│   └── healthcare/
├── services/
├── hooks/
├── lib/
└── styles/
```

## Backend principles

Backend authorization should be based on:
- authenticated identity
- role
- resource ownership/relationship
- explicit permissions

Example:

```text
Doctor A requests Patient B's record
        ↓
Authenticate Doctor A
        ↓
Check doctor permission
        ↓
Check relationship/authorization
        ↓
Return only permitted fields
```

## Data domains

At minimum, the architecture will likely need entities corresponding to:
- User
- Role
- Patient profile
- Doctor profile
- Hospital
- Appointment
- Availability
- Leave
- Notification
- Message
- Conversation
- Call
- Membership/subscription

The exact database schema is **not finalized by the supplied designs** and must not be generated solely from the UI.

## Authentication

Authentication should support the states represented by the doctor reference:
- sign in
- invalid credentials
- forgot password
- verification code
- password reset
- account creation
- hospital verification pending

The exact identity provider, token/session strategy, MFA policy, and verification mechanism are engineering decisions.

## Routing

Routes should reflect product concepts, not component names.

Example conceptual routes:

```text
/auth/sign-in
/auth/sign-up
/auth/forgot-password
/auth/reset-password

/doctor
/doctor/appointments
/doctor/calendar
/doctor/patients
/doctor/messages
/doctor/calls
/doctor/profile

/patient/...
```

Exact URLs are implementation choices.

## API rule

Screens consume feature/domain services.

Do not let visual components directly encode business rules.

## Testing

Prioritize:
- authentication
- authorization
- appointment transitions
- availability conflicts
- leave conflicts
- message permissions
- patient-data access
- account deletion
- responsive navigation

## Patient-specific domain modules

The Patient Desktop reference confirms these first-class domains:

```text
features/
├── auth/
├── onboarding/
├── appointments/
│   ├── booking/
│   ├── upcoming/
│   ├── history/
│   └── rescheduling/
├── hospitals/
├── doctors/
├── subscriptions/
│   ├── plans/
│   ├── family-members/
│   ├── payment-methods/
│   └── payment-history/
├── analytics/
├── profile/
├── notifications/
└── support/
```

### Important domain separation

Appointment booking should not be implemented as a single giant screen component.

Conceptually separate:

```text
Hospital Search
    ↓
Hospital Selection
    ↓
Doctor Selection
    ↓
Date Availability
    ↓
Time Availability
    ↓
Appointment Confirmation
    ↓
Booking Result
```

This will make the workflow easier to reuse on mobile and desktop.

### Subscription domain

The subscription system should be treated as a domain with its own state rather than a profile-page feature.

At minimum, the UI demonstrates:
- no active subscription
- single membership
- family membership
- payment method absent
- payment method present
- payment history
- family member management
- cancellation/manage actions

The backend must remain the authority for subscription state.

## Final four-POV structure

```text
Shared Domain / API / Auth
          │
    ┌─────┴─────┐
    │           │
 Patient      Doctor
    │           │
 Mobile      Mobile
 Desktop     Desktop
```

Do not build four independent products. Share domain services, API contracts, auth, validation, business rules, and UI primitives; vary role workflows and platform presentation.

Confirmed shared domains include authentication, profile/account, appointments, hospital/provider discovery, subscriptions/membership, payments, notifications, and calendar/availability. Patient-specific domains include family membership, health-information onboarding, patient booking, and analytics/activity. Doctor-specific domains include doctor availability, leave, patient management, hospital verification, and doctor call/messaging workflows.
