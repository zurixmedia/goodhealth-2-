# 02 — User Roles and Permissions

## Confirmed roles

### Patient

- Supports mobile and desktop experiences
- Access to appointment booking, subscriptions, analytics, profile, and payment management
- May manage family membership and add family members

### Doctor

- Supports mobile and desktop experiences
- Access to appointment dashboard, availability, leave, patient details, calls, messaging, notifications, profile, and hospital verification

### Public visitor

- Access to landing page, about, contact, pricing, FAQ, and conversion paths

### Admin / Operations

- Not confirmed by supplied sources
- May be required for verification, provider operations, or auditing, but no UI or workflow is currently defined

## Role selection

The supplied product references confirm that account creation begins with role selection:

- Role selection: `Doctor` vs `Patient`
- The onboarding flow branches by role after selection
- This is a confirmed boundary and should persist throughout registration

## Permission model

Use capability-based authorization rather than route-only rules.

Example permissions:

- `auth.sign_in`
- `auth.password_reset`
- `patient.dashboard.read`
- `patient.appointments.manage`
- `patient.subscriptions.manage`
- `doctor.appointments.read`
- `doctor.availability.manage`
- `doctor.leave.apply`
- `doctor.messages.use`
- `doctor.calls.use`
- `profile.manage`
- `notifications.read`
- `notifications.manage`

## Confirmed doctor permissions

Based on the doctor mobile reference, doctors should have permissions for:

- viewing appointment summaries and details
- managing availability
- applying for leave
- viewing patient details
- participating in messaging and calls
- viewing call history
- managing hospital association and verification state
- managing profile and security settings

## Confirmed patient permissions

Based on the patient references, patients should have permissions for:

- onboarding registration and subscription selection
- booking appointments
- viewing upcoming and history appointments
- rescheduling and cancelling appointments (TBD exact rules)
- managing subscription plans and payment methods
- viewing analytics/activity
- editing profile and notification settings

## Shared permissions

Common permissions across roles include:

- profile management
- notification settings
- security/login history
- account deletion
- accessing supported landing and auth flows

## Role restriction guidance

- The product must enforce role restrictions in data services and APIs, not only in UI navigation.
- Doctor-only screens must be unavailable to patient accounts at the API/data layer.
- Patient-only workflows must be unavailable to doctor accounts at the API/data layer.
- Shared screens should still validate the active role and permissions.

## Unresolved permission decisions

- Whether one account may hold both Patient and Doctor roles
- Role-switching rules and active role selection behavior
- Whether family members are separate authenticated users or subscription-linked profiles
- Exact permission matrix for patient and doctor actions, especially around appointment cancellation, clinical data access, and communication
- Whether subscriptions are required for specific patient actions
