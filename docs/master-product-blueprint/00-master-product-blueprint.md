# Master Product Blueprint

## Executive Summary

GoodHealth is a multi-role healthcare platform for patients and doctors that combines public marketing, authenticated healthcare workflows, appointment management, membership/subscription services, communication, and profile management.

### Who uses it

- Patients: mobile and desktop experiences for appointment booking, subscriptions, health onboarding, analytics, and account management.
- Doctors: mobile and desktop experiences for appointment management, availability, leave, patient details, messaging, calls, and profile/hospital verification.
- Public visitors: landing page, about/contact, pricing, FAQ, and conversion paths to sign up or book.

### Major product branches

- Public website
- Authentication / onboarding
- Patient mobile
- Patient desktop
- Doctor mobile
- Doctor desktop
- Shared backend/domain services

### Major domains

- Authentication / Identity
- User / Profile
- Patient management
- Doctor management
- Appointments
- Availability / Calendar
- Leave
- Subscriptions / Memberships
- Payments
- Notifications
- Messaging / Conversations
- Calls / Telehealth
- Hospitals / Providers
- Health information / onboarding
- Administration / operations (TBD)

### Major workflows

- Public visitor browse and convert
- Account creation with role selection
- Sign in and password recovery
- Patient onboarding with subscription and health questionnaire
- Patient appointment booking, rescheduling, cancellation
- Patient subscription management and family membership
- Doctor appointment dashboard and patient details
- Doctor availability and leave management
- Doctor communication through messaging and calls
- Profile and security settings

### Mobile/desktop strategy

GoodHealth shares domain logic, API contracts, and core workflows across platforms while allowing mobile and desktop to vary in layout, navigation, and interaction patterns. Mobile uses compact full-screen workflows; desktop uses persistent shells and richer information density.

### Known architecture dependencies

- Shared domain model and auth
- Feature modules for auth, appointments, subscriptions, profile, messaging, calls, notifications
- Shared design system with responsive components
- Backend authorization by identity, role, permissions, and resource relationship
- Explicit state handling for loading, empty, error, success, and authorization states

### Unresolved decisions

- Exact role model and whether admin/operations exist
- Multi-role account behavior and role switching rules
- Book Now behavior for unauthenticated visitors
- Membership requirements for booking
- Payment provider and billing rules
- Identity/auth provider, social login, MFA, OTP policy
- Doctor verification approval/rejection workflow
- Family-member account access and management rules
- Appointment lifecycle rules, cancellation/rescheduling policies, and availability recurrence
- Detailed patient desktop/mobile and doctor desktop UI mapping beyond supplied references
- Exact backend technology, mobile technology, database, hosting, analytics, and notification infrastructure
- Clinical data authorization, retention, audit, and messaging/call policy
- Exact design tokens, fonts, and canonical visual source

### Recommended implementation order

1. Product/domain foundation and shared auth
2. Core information architecture and routing model
3. Shared design system and UI primitives
4. Patient and doctor feature domains with vertical slices
5. Authentication and onboarding flows
6. Appointment booking, availability, and calendar
7. Subscription/family membership and payments
8. Messaging, calls, notifications, analytics
9. Desktop shell variants and responsive navigation
10. State/error/accessibility testing and unresolved decision resolution
