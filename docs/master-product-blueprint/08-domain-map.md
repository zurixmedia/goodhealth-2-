# 08 — Domain Map

## Purpose

This document maps confirmed, inferred, and unresolved domain entities for GoodHealth.

## Confirmed entities

### User

- Represents an authenticated identity
- Has role, authentication data, and profile metadata
- Shared across patient and doctor branches

### Patient

- Patient profile and account
- Onboarding with subscription and health information
- Appointment booking and histories
- Family membership associations

### Doctor

- Doctor profile and account
- Hospital association and verification status
- Availability and leave
- Appointment management and patient access
- Communication through messages and calls

### Hospital

- Represents provider/hospital entities
- Used for search and appointment booking
- Doctor association for verification

### Appointment

- Represents scheduled patient-doctor interactions
- Includes status, mode (physical/virtual), date/time, doctor, patient, and location

### Availability

- Doctor availability schedule and time slots
- Used for booking and calendar display

### Leave

- Doctor leave request with date range and reason
- Impacts availability and scheduling

### Subscription / Membership

- Patient subscription plan
- Single or family membership
- Payment entitlement and billing state

### PaymentMethod

- Stored payment instrument for checkout
- Used for subscription payments and appointment-related charges

### Notification

- Notifications for both patients and doctors
- May include appointment reminders, status updates, and alerts

### Message

- Conversation messages between doctor and patient
- Visible in messaging workflows

### Conversation

- Thread or chat channel for doctor/patient communication
- Includes participants and message history

### Call

- Telehealth call sessions or history entries
- Includes call status, duration, and participants

### Profile

- User profile details and completion state
- Shared fields for both patient and doctor, with role-specific profile data

### HealthInformation

- Patient health data collected during onboarding
- Includes blood group, genotype, allergies, chronic conditions, and symptoms

### Verification

- Doctor/hospital verification state
- Includes pending, approved, rejected, needs correction

## Inferred entities

### FamilyMember

- May represent additional members under a patient family membership
- Exact account and access model is not fully confirmed

### Payment

- Represents completed transactions or billing records
- Inferred from payment history and checkout screens

### Analytics / Activity

- Patient activity and appointment analytics data
- Inferred from desktop analytics screens

### PatientRecord

- Clinical details or patient-specific health record data
- Inferred from patient detail screens shown to doctors

### MembershipPlan

- Subscription products such as single and family plans
- Inferred from pricing and plan-selection screens

## Unresolved entities

### Admin / Operations

- No confirmed screens or workflows
- May be required for doctor verification, provider management, or audit

### RoleSwitch / MultiRoleAccount

- Whether a single account can have both doctor and patient roles
- The active role model is unresolved

### FamilyMemberAccount

- Whether family members are separate authenticated users, linked profiles, or simply managed contacts
- The exact relationship to subscription and booking is unresolved

### Provider / Specialty

- Hospital specialties and doctor specialties are implied, but exact domain structure is not confirmed

### BillingSubscription

- Exact billing contract entity, renewal rules, and entitlement logic are unresolved

## Domain relationship overview

- User owns a Profile
- User is linked to either a Patient or Doctor domain
- Patient has one Subscription/Membership
- Patient may include FamilyMembers under membership
- Patient books Appointments with Doctor and Hospital
- Doctor sets Availability and requests Leave
- Appointment references doctor, patient, and potentially hospital/provider
- Messages and Calls are associated with Conversations between patient and doctor
- Notifications are generated for users based on events
- HealthInformation belongs to Patient and is sensitive
- Verification belongs to Doctor and Hospital association

## Notes

- The domain model must remain consistent across mobile and desktop.
- Do not invent entities beyond those supported by the design without marking them unresolved.
- Avoid committing to exact database tables or fields until backend design is confirmed.
