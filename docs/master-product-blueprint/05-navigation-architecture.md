# 05 — Navigation Architecture

## Overview

This section defines navigation by product branch and platform while preserving shared domain logic and role protection.

## Navigation categories

- Public navigation
- Authentication navigation
- Patient navigation
- Doctor navigation

## Public navigation

### Desktop

- Top header with: Home, About, Contact, Pricing, FAQ, Sign In, Sign Up
- Footer with contact and social links

### Mobile

- Simplified header with brand and menu icon
- Primary CTAs: Sign In, Sign Up, Book Now
- Bottom or drawer access to contact/FAQ if needed

### Public destinations

- Home
- About
- Contact
- Coverage / Services
- Pricing
- FAQ

## Authentication navigation

### Common behavior

- Entry point from public CTAs
- Role selection before role-specific onboarding
- Clear sign-in and sign-up separation
- Persistent link to switch between Sign In and Create Account
- Clear path to Forgot Password

### Route structure (conceptual)

```
/auth/welcome
/auth/sign-in
/auth/sign-up
/auth/forgot-password
/auth/verify
/auth/reset-password
/auth/verification-pending
```

### Protected routes

- Authentication routes are unauthenticated access only
- Authenticated users should be redirected away from sign-in/sign-up pages

## Patient navigation

### Patient desktop

- Persistent left sidebar with top-level items:
  - Dashboard
  - Appointments
  - Subscriptions
  - Analytics
  - Profile
- Header actions: notification bell, account/profile menu, help/chat
- Secondary contextual navigation inside workflows for filters, tabs, and modals

### Patient mobile

- Bottom navigation or tab bar for primary destinations:
  - Dashboard
  - Appointments
  - Subscriptions
  - Profile
- In-workflow full-screen pages for booking and onboarding
- Back navigation for nested workflows

### Authenticated patient routes (conceptual)

```
/patient/dashboard
/patient/appointments
/patient/appointments/book
/patient/appointments/upcoming
/patient/appointments/history
/patient/subscriptions
/patient/analytics
/patient/profile
```

### Role restrictions

- Only patient accounts may access patient routes
- Shared patient routes must still validate the active role and permissions

## Doctor navigation

### Doctor desktop

- Role-specific shell with top-level destinations for:
  - Dashboard
  - Calendar
  - Appointments
  - Messages
  - Calls
  - Profile
- Contextual actions for appointment filters, availability settings, and patient details

### Doctor mobile

- Tab or menu-based primary navigation for:
  - Dashboard
  - Calendar
  - Appointments
  - Messages
  - Calls
  - Profile
- Full-screen workflows for booking details, patient detail view, and call state

### Authenticated doctor routes (conceptual)

```
/doctor/dashboard
/doctor/calendar
/doctor/appointments
/doctor/messages
/doctor/calls
/doctor/profile
```

### Role restrictions

- Only doctor accounts may access doctor routes
- Shared doctor routes must validate role and permission before displaying sensitive data

## Platform differences

### Shared navigation concepts

- Consistent semantic sections across mobile and desktop
- Shared feature names and access patterns
- Shared state handling for loading, empty, and error states

### Desktop differences

- Persistent shell navigation
- Higher information density
- Multi-pane booking and analytics screens
- Modal/popup patterns for edits and rescheduling

### Mobile differences

- Bottom navigation, full-screen workflows
- Step-by-step onboarding and booking flows
- More explicit success/empty states
- Modal-like transitions handled as full pages where needed

## Unresolved navigation decisions

- Exact doctor desktop and patient mobile shell patterns
- Whether `Book Now` is direct booking entry or sign-in gated CTA
- Global route naming conventions and URL structure
- Whether patient mobile uses bottom tabs or a drawer for authenticated navigation
- Exact breadcrumb/back behaviors for multi-step booking and onboarding flows
