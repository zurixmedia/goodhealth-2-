# 10 — Cross-Platform Strategy

## Purpose

This document defines how GoodHealth shares core domain logic while varying platform-specific presentation.

## Shared strategy

### Shared domain logic

- Authentication and identity
- User/profile management
- Appointments
- Notifications
- Subscriptions/memberships
- Payments and payment methods
- Messaging and conversations
- Call history and telehealth sessions
- Health information and onboarding
- Verification and hospital association

### Shared design system

- Semantic tokens for typography, color, spacing, and elevation
- Shared components for navigation, forms, cards, data lists, and feedback
- Reusable patterns for loading, empty, error, and success states
- Responsive styling that adapts shared components to mobile and desktop layouts

### Shared backend

- Single backend exposes feature/domain services
- Shared API contracts for Patient and Doctor branches
- Backend authorization based on identity, role, permissions, and relationships
- Common data protection rules for clinical and personal information

## Mobile strategy

### Patient mobile

- Full-screen onboarding and booking flows
- Compact bottom navigation or tab bar for authenticated use
- Step-by-step plan selection and health-information entry
- Explicit empty/no-result/success states

### Doctor mobile

- Dashboard and appointment summary as primary entry
- Tab-based access to calendar, appointments, messages, calls, and profile
- Full-screen patient and call workflows
- Clear status badges for appointments and verification

### Mobile presentation differences

- Mobile uses stacked, vertical flows and explicit transitions
- Complex booking and onboarding tasks are broken into sequential screens
- Mobile may treat selection and confirmation steps as separate full screens

## Desktop strategy

### Patient desktop

- Persistent sidebar navigation
- Higher information density with dashboard cards and tables
- Booking workflow supported by search, selection, and modals
- Rich analytics and subscription management

### Doctor desktop

- Role-specific desktop shell with top-level workflows
- Potential multi-pane or sidebar detail views for appointment and patient management
- Desktop can surface more data and faster navigation between sections

### Desktop presentation differences

- Desktop uses persistent shell navigation and sidebars
- More data displayed per screen; modals used for editing and rescheduling
- Desktop booking may keep hospital, doctor, calendar, and summary visible in one workflow

## Role-aware presentation

- Do not duplicate business logic per role
- Use role-aware routing and rendering layers
- Share components and services, but separate patient and doctor workflows
- Keep terminology consistent across roles and platforms

## Responsive principle

- Maintain same feature semantics across all platforms
- Allow UI layout to change for screen size and interaction model
- Reuse component families, but adapt navigation and density

## Unresolved cross-platform decisions

- Exact patient mobile authenticated navigation pattern (tabs vs bottom nav)
- Exact doctor desktop shell structure and screen layout
- Whether certain workflows should be modal-driven or page-driven on desktop
- Any platform-specific differences in booking/rescheduling navigation
