# 09 — State and Business Rule Map

## Purpose

This document captures feature-specific states and the business rules that are confirmed or require resolution.

## Authentication

- initial
- loading
- authenticated
- invalid email
- incorrect password
- requested password recovery
- code sent
- invalid code
- expired code
- password reset success
- unauthorized
- verification pending

## Doctor verification

- pending (confirmed)
- approved (inferred)
- rejected (unresolved)
- needs correction (unresolved)

## Appointment

- initial
- loading
- confirmed
- upcoming
- cancelled
- physical
- virtual
- completed (inferred)
- rescheduled (inferred)
- pending (unresolved if shown)
- error

## Availability

- initial
- loading
- available
- unavailable
- selected
- saved
- error

## Leave

- initial
- loading
- pending submission
- submitted
- error
- conflict (unresolved)

## Profile

- initial
- loading
- populated
- partial completion
- empty
- error
- success

## Patient onboarding

- initial
- in progress
- plan selection
- family member entry
- payment required
- payment successful
- health information entry
- account created successfully
- error

## Subscription

- no active subscription
- single membership
- family membership
- payment method missing
- payment method available
- payment history available
- active
- cancelled (inferred)
- expired (unresolved)
- pending renewal (unresolved)

## Payment method

- initial
- loading
- available
- absent
- error
- success

## Booking

- initial
- searching
- results found
- no results
- selected
- date selected
- time selected
- review
- confirmation
- success
- error

## Appointment management

- initial
- upcoming present
- upcoming empty
- history present
- history empty
- rescheduling
- cancellation
- success
- error

## Messaging

- initial
- loading
- populated
- empty
- sending
- sent
- error

## Calls

- initial
- calling
- ongoing
- completed (inferred)
- history loaded
- error

## Notifications

- initial
- loading
- populated
- empty
- read
- unread
- error

## Analytics / Activity

- initial
- loading
- populated
- empty
- error

## Family membership

- initial
- single membership
- family membership
- add member
- member list populated
- member list empty
- error

## Health information

- initial
- loading
- entry
- saved
- error

## Business rules

### Authentication

- Authentication must be enforced at the backend by identity, role, and permissions.
- Invalid credentials must show inline errors.
- Forgot password requires verification code before password reset.
- Doctor account creation includes hospital verification pending.

### Role selection

- Role is selected during account creation and determines the onboarding branch.
- The role selection boundary is confirmed; it must be persisted throughout sign-up.

### Appointment booking

- Booking is a multi-step workflow.
- Booking should re-check availability before final submission.
- The backend is authoritative for availability and appointment state.

### Doctor availability and leave

- Availability is managed by the doctor and is distinct from leave.
- Leave requests include from/to dates and reason.
- Appointment conflicts with leave are unresolved and must be defined.

### Subscription

- Subscription state is not purely UI; it must be backend-owned.
- Family membership includes a member-management concept.
- Exact billing, renewal, and cancellation rules are unresolved.

### Health information

- Health data is sensitive and protected.
- Access must be authorized and limited to appropriate roles.
- The patient health questionnaire data is part of onboarding.

### Communication

- Messaging and calls appear in the doctor workflow.
- Clinical communication rules, recording policy, and retention are unresolved.

### Profile and security

- Profile editing requires data validation.
- Delete account requires explicit confirmation and backend enforcement.
- Sensitive changes may require re-authentication (unresolved exact rules).

## Unresolved business rules

- Appointment cancellation and rescheduling policies
- Book Now unauthenticated behavior
- Membership requirement for booking
- Hospital/provider discovery and specialty matching
- Doctor verification approval/rejection workflow
- Family member access, booking rights, and account ownership
- Clinical data access and sharing rules
- Messaging/call retention and audit policies
- Exact notification delivery channels and preferences
