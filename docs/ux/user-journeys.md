# User Journeys

## Public user

1. Landing
   - Entry from root route `/`
   - Goal: learn about the product, coverage, membership, and sign-up paths
   - Actions: review info, view pricing, help, sign in, sign up
   - Exit: sign in or sign up

2. Information discovery
   - Entry from landing or help pages
   - Goal: understand service offerings and support
   - Actions: view help content, FAQs, pricing, coverage information
   - Exit: continue to sign-up or sign-in

3. Pricing
   - Entry from public pricing route
   - Goal: compare membership plans and conversion paths
   - Exit: sign up or return to landing

4. Sign up
   - Entry from public CTA or auth entry route
   - Goal: create an account
   - Data required: email, password, name optional, role selection or default patient role depending implementation
   - Success: account created, redirect to auth or onboarding/verification flow

5. Sign in
   - Entry from auth sign-in route
   - Goal: access authenticated app
   - Success: session created, redirect to role-aware app boundary

## New patient

1. Entry into app
   - Public sign-up or role-based sign-in
2. Authentication
   - Password policy and session creation
3. Account creation
   - User created with patient role and pending verification status
4. Verification / onboarding
   - Only supported by architecture as a pending verification state; no final UI is defined beyond domain status
5. Patient application
   - Access patient-only routes and features
6. Patient actions
   - Appointment booking, profile management, subscription management, payments, messaging, notifications depending workflow support

## Existing patient

1. Authentication
   - Sign in with session cookie
2. Patient application
   - Access patient role boundary
3. Major workflows
   - appointments, profile, subscription, billing/payment, family membership related screens, notifications, messaging if supported by the domain model
4. Logout
   - End active session and redirect to public or auth entry

## Doctor

1. Authentication
   - Sign in with doctor role credentials
2. Doctor application
   - Access doctor protected routes
3. Major workflows
   - dashboard, patient records and appointment management, availability, leave requests, messaging, calls, hospital verification profile
4. Logout
   - End active session and redirect to sign-in or landing

## Role coverage

- Public user: supported by landing, pricing, help, sign-in, sign-up
- Patient: supported by patient-specific protected routes and domain models
- Doctor: supported by doctor-specific protected routes and domain models

No additional role is defined by the approved architecture.
