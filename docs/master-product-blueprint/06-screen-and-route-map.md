# 06 — Screen and Route Map

## Purpose

This screen map defines confirmed routes, screens, states, and transitions for the GoodHealth product branches.

## Screen map structure

For each row:

- Role
- Platform
- Feature
- Route
- Screen
- State
- User action
- Destination

## Public website

- Role: Public
- Platform: Web
- Feature: Home / Landing
- Route: `/`
- Screen: Landing page
- State: populated
- User action: Click Sign In / Sign Up / Book Now
- Destination: `/auth/sign-in` or `/auth/sign-up`

- Role: Public
- Platform: Web
- Feature: About
- Route: `/about`
- Screen: About page
- State: populated
- User action: Navigate from header or footer
- Destination: `/`

- Role: Public
- Platform: Web
- Feature: Contact
- Route: `/contact`
- Screen: Contact page
- State: populated
- User action: Navigate from header or footer
- Destination: `/`

- Role: Public
- Platform: Web
- Feature: Pricing
- Route: `/pricing`
- Screen: Pricing page
- State: populated
- User action: Select plan / sign up
- Destination: `/auth/sign-up`

- Role: Public
- Platform: Web
- Feature: FAQ
- Route: `/faq`
- Screen: FAQ page
- State: populated
- User action: Navigate from header or footer
- Destination: `/`

## Authentication

- Role: Public
- Platform: Mobile/Desktop
- Feature: Role selection
- Route: `/auth/welcome`
- Screen: Role selection
- State: populated
- User action: Choose Doctor or Patient
- Destination: `/auth/sign-up?role=doctor` or `/auth/sign-up?role=patient`

- Role: Public
- Platform: Mobile/Desktop
- Feature: Sign In
- Route: `/auth/sign-in`
- Screen: Sign In
- State: initial / invalid email / incorrect password / loading
- User action: Submit credentials
- Destination: role-specific dashboard or show inline error

- Role: Public
- Platform: Mobile/Desktop
- Feature: Forgot Password
- Route: `/auth/forgot-password`
- Screen: Forgot Password
- State: initial / submitted / error
- User action: Submit email/identifier
- Destination: `/auth/verify`

- Role: Public
- Platform: Mobile/Desktop
- Feature: Verification Code / OTP
- Route: `/auth/verify`
- Screen: Verification code entry
- State: initial / invalid / expired / submitted
- User action: Enter code
- Destination: `/auth/reset-password`

- Role: Public
- Platform: Mobile/Desktop
- Feature: Reset Password
- Route: `/auth/reset-password`
- Screen: Reset Password
- State: initial / success / error
- User action: Submit new password
- Destination: `/auth/sign-in`

- Role: Doctor
- Platform: Mobile/Desktop
- Feature: Hospital verification pending
- Route: `/auth/verification-pending`
- Screen: Verification pending
- State: pending
- User action: Await verification or contact support
- Destination: authenticated doctor app when approved

## Patient screens and routes

### Dashboard

- Role: Patient
- Platform: Desktop
- Feature: Dashboard
- Route: `/patient/dashboard`
- Screen: Dashboard
- State: populated / empty onboarding / no upcoming appointments
- User action: Click New Appointment / Manage Subscription / View notifications
- Destination: `/patient/appointments` or `/patient/subscriptions`

- Role: Patient
- Platform: Mobile
- Feature: Dashboard
- Route: `/patient/dashboard`
- Screen: Dashboard
- State: populated / empty upcoming / loading
- User action: Tap New Appointment / View appointments
- Destination: `/patient/appointments`

### Appointment booking

- Role: Patient
- Platform: Desktop
- Feature: Appointment booking
- Route: `/patient/appointments/book`
- Screen: Booking entry
- State: search / no results / doctor select / date select / time select / confirmation / success
- User action: Search hospital / select doctor / choose date/time / confirm booking
- Destination: `/patient/appointments/confirmation`

- Role: Patient
- Platform: Mobile
- Feature: Appointment booking
- Route: `/patient/appointments/book`
- Screen: Booking entry
- State: search / no results / doctor select / date select / time select / confirmation / success
- User action: Search hospital / select doctor / choose date/time / confirm booking
- Destination: `/patient/appointments/success`

### Appointment management

- Role: Patient
- Platform: Desktop
- Feature: Manage appointments
- Route: `/patient/appointments`
- Screen: Appointment list
- State: upcoming present / upcoming empty / history present / history empty
- User action: Select appointment / reschedule / cancel
- Destination: `/patient/appointments/reschedule` or cancellation flow

- Role: Patient
- Platform: Mobile
- Feature: Manage appointments
- Route: `/patient/appointments`
- Screen: Appointment list
- State: upcoming present / empty / history present / empty
- User action: Tap appointment / reschedule / cancel
- Destination: `/patient/appointments/reschedule`

### Subscriptions

- Role: Patient
- Platform: Desktop
- Feature: Subscription management
- Route: `/patient/subscriptions`
- Screen: Subscriptions
- State: no active subscription / single / family / payment method absent / payment history
- User action: Choose plan / manage plan / add payment method
- Destination: `/patient/subscriptions/checkout`

- Role: Patient
- Platform: Mobile
- Feature: Subscription management
- Route: `/patient/subscriptions`
- Screen: Subscriptions
- State: no active subscription / single / family / payment method absent / payment history
- User action: Choose plan / manage plan / add payment method
- Destination: `/patient/subscriptions/checkout`

### Analytics

- Role: Patient
- Platform: Desktop
- Feature: Analytics
- Route: `/patient/analytics`
- Screen: Analytics overview
- State: populated / empty
- User action: Review activity
- Destination: stay on analytics

- Role: Patient
- Platform: Mobile
- Feature: Analytics
- Route: `/patient/analytics`
- Screen: Analytics activity
- State: populated / empty
- User action: Review activity
- Destination: stay on analytics

### Profile

- Role: Patient
- Platform: Desktop
- Feature: Profile
- Route: `/patient/profile`
- Screen: Profile settings
- State: populated / partial completion / no profile photo
- User action: Edit details / add payment method / manage notifications
- Destination: updated profile or other profile actions

- Role: Patient
- Platform: Mobile
- Feature: Profile
- Route: `/patient/profile`
- Screen: Profile settings
- State: populated / partial completion
- User action: Edit profile / manage security / delete account
- Destination: updated profile or related settings

## Doctor screens and routes

### Dashboard

- Role: Doctor
- Platform: Mobile
- Feature: Dashboard
- Route: `/doctor/dashboard`
- Screen: Appointment summary
- State: populated / loading
- User action: Select appointment / view details
- Destination: `/doctor/appointments`

### Calendar

- Role: Doctor
- Platform: Mobile
- Feature: Calendar
- Route: `/doctor/calendar`
- Screen: Availability
- State: available / leave / date/time selection
- User action: Set availability / apply leave
- Destination: save availability / leave flow

### Appointments

- Role: Doctor
- Platform: Mobile
- Feature: Appointments
- Route: `/doctor/appointments`
- Screen: Appointment list
- State: upcoming / cancelled / loading
- User action: View appointment details
- Destination: appointment details screen

### Messages

- Role: Doctor
- Platform: Mobile
- Feature: Messaging
- Route: `/doctor/messages`
- Screen: Conversation list / message thread
- State: populated / empty
- User action: Select conversation / send message
- Destination: conversation screen

### Calls

- Role: Doctor
- Platform: Mobile
- Feature: Calls
- Route: `/doctor/calls`
- Screen: Call history
- State: history present / no calls
- User action: Start call / view call details
- Destination: call state screen

### Profile

- Role: Doctor
- Platform: Mobile
- Feature: Profile
- Route: `/doctor/profile`
- Screen: Profile settings
- State: populated
- User action: Edit profile / manage hospital / notifications / security
- Destination: saved changes / related settings

### Doctor desktop

- Role: Doctor
- Platform: Desktop
- Feature: Doctor application shell
- Route: `/doctor/...`
- Screen: Desktop branch
- State: TBD
- User action: role-specific navigation
- Destination: doctor desktop workflows

## Screen-state distinctions

- Route: canonical URL or entry point
- Page: rendered screen for route
- Modal: overlay state for selection or confirmation
- Drawer: side panel for settings or details (inferred)
- Overlay: transient messages or feedback
- Component state: button disabled/active, validation
- Loading state: data fetch in progress
- Empty state: no items/content to show
- Error state: validation or fetch failure
- Success state: completed action or confirmation

## Unresolved route decisions

- Exact patient mobile routes for booking substeps
- Exact doctor desktop routes and screen mapping
- Whether booking and rescheduling are separate route sequences or modal-driven workflows
- Whether profile sub-actions use nested routes or on-page sections
