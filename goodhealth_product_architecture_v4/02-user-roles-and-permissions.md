# 02 — User Roles and Permissions

## Confirmed roles / branches

### Patient
The user has explicitly established a patient POV for both mobile and desktop.

Detailed patient permissions are **TBD from the patient references**.

Expected architecture placeholder:
- account/authentication
- onboarding
- healthcare discovery
- appointment workflow
- personal account/profile
- communication/consultation where supported by the final product specification

Do not implement additional patient capabilities until confirmed by product/design requirements.

### Doctor
The supplied mobile reference establishes a doctor experience.

Doctor capabilities represented in the reference include:
- viewing appointment summary
- viewing appointments
- viewing patient information
- managing availability/calendar
- applying for leave
- viewing notifications
- managing profile
- managing hospital association
- managing notification/security settings
- viewing call history
- participating in calls
- messaging a patient
- authentication
- password recovery
- account creation
- hospital verification status

### Admin / operations
The overall architecture may require an administrative/operations branch, but no admin screens were supplied in this pass.

Status: **TBD — do not invent UI.**

## Permission model

Use capability-based authorization.

Conceptually:

```text
user
 ├── identity
 ├── role
 └── permissions
       ├── appointments.read
       ├── appointments.manage
       ├── patients.read
       ├── availability.manage
       ├── profile.manage
       ├── messages.use
       └── calls.use
```

The exact permission matrix must be finalized before production authorization is implemented.

## Role switching

Do not assume that a person can freely switch between Patient and Doctor.

If multi-role accounts are required, define:
- account model
- active role
- role switching rules
- data isolation
- navigation behavior
- onboarding requirements

Status: **TBD.**

## Security principle

UI hiding is not authorization.

Every sensitive operation must be authorized server-side.

## Patient permissions — confirmed by Patient Desktop reference

The Patient Desktop source confirms that a patient can access product areas corresponding to:
- dashboard
- appointments
- subscription management
- analytics/activity
- profile
- payment method management
- appointment booking
- family membership management

Authorization must still determine exactly which records and actions are allowed. The UI alone must not be treated as the permission model.

### Family membership

The reference shows a family/friends membership with an `Add new member` workflow and member management.

This establishes a product concept of a subscription-associated member list.

The final domain model must define:
- whether added members need separate accounts
- whether the payer controls all members
- whether members can book independently
- whether members can access their own records
- what happens when a family plan is cancelled

These details are not fully established by the visual reference.

## Shared role selection — confirmed

The Patient Mobile reference explicitly shows `Create an account` → `Are you a:` → `Doctor` / `Patient`. This is a confirmed onboarding boundary. After selection, the onboarding flow branches by role.

```text
Create Account → Are you a? → Doctor → Doctor onboarding
                         └────→ Patient → Patient onboarding
```
