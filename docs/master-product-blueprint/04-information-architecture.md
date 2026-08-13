# 04 — Information Architecture

## Global hierarchy

GoodHealth should use a structured information architecture that separates public, auth, patient, and doctor branches.

```
GoodHealth
├── Public
│   ├── Home
│   ├── About
│   ├── Contact
│   ├── Coverage
│   ├── Pricing
│   └── FAQ
├── Authentication
│   ├── Sign In
│   ├── Sign Up
│   ├── Role Selection
│   ├── Forgot Password
│   ├── Verification Code
│   ├── Reset Password
│   └── Verification Pending
├── Patient
│   ├── Dashboard
│   ├── Appointments
│   ├── Subscriptions
│   ├── Analytics
│   └── Profile
└── Doctor
    ├── Dashboard
    ├── Calendar
    ├── Appointments
    ├── Messages
    ├── Calls
    └── Profile
```

## Public section

- Home/Landing
- About
- Contact
- Coverage / Services
- Pricing
- FAQ
- Sign In / Sign Up entry points
- Book Now conversion path

## Authentication section

- Welcome / Role selection
- Sign In
- Sign Up / Create Account
- Forgot Password
- Verification Code / OTP
- Reset Password
- Hospital verification pending

## Patient section

### Patient desktop hierarchy

```
Patient Desktop
├── Dashboard
│   ├── Onboarding prompt
│   ├── New Appointment
│   ├── Manage Subscription
│   ├── Upcoming Appointments
│   └── Notifications
├── Appointments
│   ├── Booking
│   │   ├── Hospital search
│   │   ├── Doctor selection
│   │   ├── Date selection
│   │   ├── Time selection
│   │   └── Booking success
│   ├── Upcoming Appointments
│   ├── Appointment History
│   ├── Analytics
│   └── Reschedule / Cancel
├── Subscriptions
│   ├── No active subscription
│   ├── Single membership
│   ├── Family membership
│   ├── Family members
│   ├── Payment method
│   └── Payment history
├── Analytics
│   ├── Appointment overview
│   ├── Appointment charts
│   ├── Recent activity
│   └── Recommendations
└── Profile
    ├── Personal details
    ├── Payment methods
    ├── Notification settings
    ├── Login history
    ├── Password management
    └── Delete account
```

### Patient mobile hierarchy

```
Patient Mobile
├── Welcome / Role selection
├── Authentication
│   ├── Sign In
│   ├── Create Account
│   ├── Forgot Password
│   ├── Verification Code
│   └── Reset Password
├── Patient Onboarding
│   ├── Account details
│   ├── DOB
│   ├── Choose plan
│   ├── Family member setup
│   ├── Payment
│   ├── Health information
│   └── Completion
└── Patient App
    ├── Dashboard
    ├── Appointments
    ├── Subscriptions
    ├── Analytics
    └── Profile
```

## Doctor section

### Doctor mobile hierarchy

```
Doctor Mobile
├── Dashboard / Appointment Summary
│   ├── Today's appointments
│   ├── Appointment details
│   ├── Patient details
│   └── Notifications
├── Calendar
│   ├── Availability
│   ├── Date selection
│   ├── Time selection
│   └── Leave application
├── Appointments
│   └── Appointment details
├── Calls
│   ├── Call history
│   ├── Calling state
│   └── Ongoing call state
├── Messages
│   └── Conversation
└── Profile / Settings
    ├── Profile
    ├── Hospital settings
    ├── Notification settings
    ├── Login history
    ├── Password management
    └── Delete account
```

### Doctor desktop hierarchy

- Confirmed as a separate branch
- Exact screens not supplied in this package
- Must align with doctor mobile capabilities and role-specific desktop navigation

## Navigation principles

- Shared domain logic and authorization across all branches
- Mobile and desktop may differ in top-level navigation pattern
- Preserve consistent terminology and feature boundaries
- Use routes for entry points and states for UI variations
- Do not create separate route for every modal or transient state

## Verified hierarchy rules

- Public and auth are unauthenticated sections
- Patient and doctor branches are authenticated and role-protected
- Role selection is a confirmed boundary during onboarding
- Doctor verification pending is a confirmed auth/onboarding state
- Family membership, subscription, and booking are patient-domain concerns
- Availability, leave, patient management, calls, and messaging are doctor-domain concerns

## Unresolved IA decisions

- Exact doctor desktop navigation structure
- Exact patient mobile navigation structure
- Whether public Book Now is a booking entry or landing CTA with sign-in gating
- Full authenticated route naming and URL conventions
