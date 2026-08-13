# 04 — Information Architecture

## Global structure

```text
GoodHealth
├── Public Website
│   ├── Home
│   ├── About
│   ├── Contact
│   ├── Coverage / Services
│   ├── Pricing
│   └── FAQ
│
├── Authentication
│   ├── Sign In
│   ├── Sign Up
│   ├── Verification
│   ├── Forgot Password
│   ├── Reset Password
│   └── Verification Pending
│
├── Patient
│   ├── Mobile
│   └── Desktop
│
├── Doctor
│   ├── Mobile
│   └── Desktop
│
└── Administration / Operations
    └── TBD
```

## Doctor mobile hierarchy

Based on the supplied Doctor's POV Mobile reference:

```text
Doctor Mobile
├── Appointment Summary / Dashboard
│   ├── Today's Appointments
│   ├── Appointment Details
│   ├── Patient Details
│   └── Notifications
│
├── Calendar
│   ├── Availability
│   ├── Date Selection
│   ├── Time Selection
│   └── Leave Application
│
├── Appointments
│   └── Appointment Details
│
├── Call History
│   └── Call
│
├── Messages
│   └── Conversation
│
└── Profile / Settings
    ├── Profile
    ├── Hospital
    ├── Notifications
    ├── Login History
    ├── Password
    └── Delete Account
```

## Navigation principle

Use two navigation layers:

### Primary navigation
The main destinations available to a role.

### Contextual navigation
Back, close, breadcrumbs, tabs, filters, or nested navigation inside a workflow.

Do not use a separate top-level route for every modal, picker, confirmation, or transient state.

## Mobile vs desktop

Mobile and desktop should share:
- domain model
- feature definitions
- terminology
- business rules
- API contracts
- design tokens

They may differ in:
- navigation pattern
- information density
- layout
- sidebars/bottom navigation
- modal vs full-page treatment

Do not fork business logic simply because the UI is different.

## Patient desktop hierarchy — confirmed

```text
Patient Desktop
├── Dashboard
│   ├── Onboarding / Profile completion
│   ├── New Appointment
│   ├── Manage Subscription
│   ├── Upcoming Appointments
│   └── Notifications
│
├── Appointments
│   ├── New Appointment Booking
│   │   ├── Search Hospital
│   │   ├── Select Hospital
│   │   ├── Select Doctor
│   │   ├── Choose Date
│   │   ├── Choose Time
│   │   ├── No Results
│   │   └── Booking Success
│   ├── Upcoming Appointments
│   ├── Appointment History
│   ├── Appointment Analytics
│   └── Reschedule / Cancel
│
├── Subscriptions
│   ├── No Subscription
│   ├── Single Membership
│   ├── Family Membership
│   ├── Family Members
│   ├── Payment Method
│   └── Payment History
│
├── Analytics
│   ├── Appointment Overview
│   ├── Appointment Over Time
│   ├── Cancellations
│   ├── Recent Activity
│   └── Recommendations
│
└── Profile
    ├── Personal Details
    ├── Profile Photo
    ├── Payment Method
    ├── Notification Settings
    ├── Newsletter
    ├── Login History
    ├── Password Management
    └── Delete Account
```

### Patient desktop shell

The reference uses a persistent left sidebar with:
- Dashboard
- Appointments
- Subscriptions
- Analytics
- Profile

The authenticated patient also has a persistent user/profile area and a floating help/chat control in the lower-right region.

Do not assume the exact desktop shell is identical for doctor desktop; role-specific navigation should remain separate.

## Patient mobile hierarchy — confirmed

```text
Patient Mobile
├── Entry / Welcome / Role Selection
│   ├── Doctor
│   └── Patient
├── Authentication
│   ├── Sign In
│   ├── Create Account
│   ├── Forgot Password
│   ├── Verification Code
│   └── Reset Password
├── Patient Onboarding
│   ├── Account Details
│   ├── DOB
│   ├── Choose Plan
│   ├── Family Members
│   ├── Payment
│   ├── Health Information
│   └── Completion
└── Patient App
    ├── Dashboard
    ├── Appointments
    │   ├── Booking
    │   ├── Upcoming
    │   ├── History
    │   └── Reschedule/Cancel
    ├── Subscription
    ├── Analytics / Activity
    └── Profile / Settings
```

Patient Mobile and Patient Desktop should share patient domain logic while using different presentation/navigation layers.
