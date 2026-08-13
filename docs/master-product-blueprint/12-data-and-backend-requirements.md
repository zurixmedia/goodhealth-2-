# 12 — Data and Backend Requirements

## Purpose

This document defines the confirmed backend and data requirements for GoodHealth based on the supplied architecture materials.

## Shared backend requirements

- Expose authentication and identity services
- Enforce role-based authorization and resource permissions
- Surface shared domain APIs for appointments, users, notifications, subscriptions, payments, messaging, and calls
- Treat design states as domain-driven states, not UI-only artifacts
- Keep business logic in services, not UI components
- Provide secure storage of health and personal information
- Support audit logging for sensitive operations (TBD)

## API domains

### Authentication

- Sign in
- Sign up
- Forgot password
- Verify code / OTP
- Reset password
- Role selection enforcement
- Hospital verification pending status

### Users and profiles

- User identity
- Profile details
- Role and permission metadata
- Login history
- Account deletion

### Patients

- Patient profile and health information
- Family membership entities
- Subscription/membership status
- Patient-specific notifications
- Appointment records

### Doctors

- Doctor profile and hospital association
- Availability schedule
- Leave requests
- Patient access permissions
- Appointment management
- Doctor-specific notifications

### Hospitals / providers

- Searchable hospital/provider records
- Hospital details for booking
- Doctor verification associations
- Specialty/coverage information (inferred)

### Appointments

- Appointment creation and booking
- Appointment status updates
- Upcoming and history queries
- Rescheduling and cancellation operations
- Physical vs virtual mode
- Appointment details including patient and doctor context

### Availability

- Doctor availability slots
- Calendar queries
- Time selection
- Conflict prevention

### Leave

- Leave request creation
- Leave state tracking
- Relation to availability and appointments

### Subscriptions / memberships

- Plan definitions
- Single and family membership models
- Payment entitlements
- Member management
- Payment history

### Payments

- Payment method management
- Transaction history
- Checkout support for plan purchases
- Payment success states

### Notifications

- Notification delivery and status
- Event-based triggers for appointments, bookings, reminders
- Notification settings per user

### Messaging and calls

- Conversation and message persistence
- Call session history
- Doctor-patient communication workflows
- Call state transitions and history

## Data requirements

### Privacy and security

- Treat patient health details as protected data
- Authorize access by role and relationship
- Use secure storage and transmission
- Log sensitive access and changes

### Clinical fields

- Patient health information includes blood group, genotype, allergies, chronic conditions, and symptoms
- Doctor view may show patient health summary in appointment details
- Clinical access rules are unresolved and must be defined

### Payment data

- Payment methods stored securely
- Payment transactions associated with subscriptions and bookings
- Card details not stored directly unless tokenized by provider

### Family membership data

- Store membership type and member list
- Define relationships between payer and family members
- Determine whether family members are separate accounts or linked profiles

## Unresolved backend decisions

- Exact database technology and schema
- Identity/auth provider selection
- Payment provider and billing integration
- Video/call provider and telehealth infrastructure
- Email/SMS provider for password recovery and notifications
- Hosting/deployment infrastructure
- Audit/logging and retention policies
- Appointment lifecycle and cancellation/refund rules
- Confirmation that family member entries correspond to separate accounts
- Whether hospital/provider discovery requires specialties and geolocation data
