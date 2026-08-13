# 01 — Product Overview

## Product identity

**GoodHealth** is presented in the supplied landing-page reference as a healthcare platform focused on making healthcare access convenient, reliable, and efficient, including hospital appointment booking.

The landing page communicates:
- convenient healthcare
- hospital/healthcare-provider access
- appointment booking
- multiple medical specialties
- membership/pricing
- user testimonials
- FAQ
- account creation and sign-in

## Product surfaces

The supplied product context establishes multiple application branches:

### Public surface
- Landing page
- About
- Contact
- Sign in
- Sign up
- Public service/coverage information
- Pricing/membership information
- FAQ

### Authenticated product
At minimum, the supplied doctor mobile reference establishes a doctor application containing:
- appointment summary/dashboard
- notifications
- patient details
- calendar/availability
- leave application
- profile
- settings
- appointments
- call history
- video/voice calling
- messaging
- authentication-related screens
- hospital verification status

### Other product branches
The user has established that the overall product also includes:
- Patient POV — mobile
- Patient POV — desktop
- Doctor POV — mobile
- Doctor POV — desktop
- authentication
- sign-up/onboarding
- other platform workflows

The exact contents of the patient and doctor desktop references are not included in the two source files supplied for this architecture pass and therefore remain to be mapped from those references.

## Core product concept

The product should be treated as a **multi-role healthcare platform**, not as a collection of unrelated pages.

The architecture therefore needs four distinct concepts:

1. **Identity** — who is signed in.
2. **Role** — what type of user they are.
3. **Capability** — what the user is allowed to do.
4. **Context** — which workflow/screen the user is currently in.

## Product architecture principle

Do not make routing the source of truth for permissions.

Use:

`Identity → Role/permissions → Feature access → Route/screen`

A route is only a UI entry point. Authorization must also be enforced at the backend/data layer.

## Public-to-authenticated transition

The landing page contains prominent conversion paths such as:
- Book Now
- Sign Up for Free
- Sign In

These should lead into clearly defined authentication/onboarding flows rather than directly assuming an authenticated user.

## Product success criteria

The product should feel like one coherent system despite having multiple roles and branches:
- consistent visual language
- predictable navigation
- clear role separation
- no dead-end screens
- explicit states
- clear confirmation for consequential actions
- minimal unnecessary steps
- consistent terminology

## Patient desktop experience — newly confirmed

The supplied Patient Desktop reference establishes an authenticated patient application with a persistent desktop navigation shell.

The visible primary areas are:
- Dashboard
- Appointments
- Subscriptions
- Analytics
- Profile

The patient dashboard includes:
- welcome/personalized greeting
- onboarding/profile completion prompts
- new appointment entry
- subscription management entry
- upcoming appointments
- notifications
- membership/status information

The patient desktop reference also establishes patient-specific workflows for:
- hospital appointment discovery and booking
- date/time selection
- booking confirmation
- appointment history
- appointment analytics
- subscription purchase/management
- family membership
- payment history
- adding payment methods
- profile editing
- notification settings
- login history
- password management
- account deletion

## Patient mobile — confirmed

The Patient Mobile reference establishes: welcome/role selection, authentication, account creation, password recovery/reset, plan selection, single and family membership, family members, payment, health-information onboarding, dashboard, appointments, booking, rescheduling/cancellation states, subscriptions, payment method/history, profile/settings, analytics/activity, and success/empty/no-result states. It explicitly shows Doctor/Patient role selection before the role-specific onboarding branches.
