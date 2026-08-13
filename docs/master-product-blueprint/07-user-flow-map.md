# 07 — User Flow Map

## Introduction

This document captures the major confirmed user flows for GoodHealth. Each flow is based on supplied architecture references and visible workflow states.

## 1. Sign up

Entry
↓
Public landing or auth welcome
↓
Create Account
↓
Role selection
├── Doctor
└── Patient
↓
Enter details
↓
Submit
↓
Decision: role
├── Doctor → Hospital verification pending
└── Patient → Subscription onboarding
↓
Success: account created / onboarding continues

## 2. Login

Entry
↓
Sign In
↓
Enter email/password
↓
Submit
↓
Decision
├── Success → authenticated app
├── Incorrect password → inline error
└── Invalid email → inline error

## 3. Password recovery

Entry
↓
Sign In
↓
Forgot Password
↓
Enter account identifier
↓
Submit
↓
Code sent
↓
Enter verification code
↓
Submit
↓
Reset Password
↓
Submit new password
↓
Success → return to Sign In

## 4. Role selection

Entry
↓
Create Account
↓
Choose role: Doctor or Patient
↓
Decision
├── Doctor → Doctor onboarding path
└── Patient → Patient onboarding path

## 5. Doctor onboarding

Entry
↓
Create Account
↓
Enter first name, last name, email, password, hospital
↓
Acknowledge terms/privacy
↓
Submit
↓
Doctor account created
↓
Verification pending state

## 6. Patient onboarding

Entry
↓
Create Account
↓
Enter account and DOB details
↓
Choose plan
├── Single membership
└── Family/friends membership
↓
Add member(s)
↓
Plan details / confirmation
↓
Payment
↓
Health-information questionnaire
↓
Account created successfully
↓
Patient dashboard

## 7. Appointment booking (Patient)

Entry
↓
Dashboard or Appointments
↓
New Appointment / Book Now
↓
Search hospital by name/location
↓
Decision
├── Results → select hospital
└── No results → adjust query / retry
↓
Select doctor
↓
Choose date
↓
Choose time
↓
Review/confirm
↓
Booking success

## 8. Appointment rescheduling (Patient)

Entry
↓
Appointments list
↓
Select upcoming appointment
↓
Reschedule
↓
Choose date
↓
Choose time
↓
Confirm
↓
Success / updated appointment

## 9. Appointment cancellation (Patient)

Entry
↓
Appointments list
↓
Select appointment
↓
Cancel appointment
↓
Confirm cancellation
↓
Success / appointment cancelled

## 10. Doctor appointment management

Entry
↓
Dashboard or Appointments
↓
Select appointment card
↓
View appointment details
↓
Inspect patient details
↓
Take action (message / call / update availability)

## 11. Doctor availability

Entry
↓
Calendar
↓
View available days
↓
Select date
↓
Select time
↓
Save availability
↓
Success

## 12. Doctor leave

Entry
↓
Calendar
↓
Apply for leave
↓
Enter from/to dates and reason
↓
Submit
↓
Success / leave applied

## 13. Messaging

Entry
↓
Appointments / Messages
↓
Select conversation
↓
View message history
↓
Compose/send message
↓
Conversation updates

## 14. Calls

Entry
↓
Appointments / Calls
↓
Select patient or call action
↓
Calling...
↓
Ongoing call
↓
Call ends
↓
Call history updated

## 15. Subscription management

Entry
↓
Subscriptions
↓
Decision
├── No active subscription → choose plan
├── Single membership → manage/cancel
└── Family membership → manage members/cancel
↓
Add/update payment method as needed
↓
Payment history and receipts

## 16. Profile management

Entry
↓
Profile / Settings
↓
Edit personal details
↓
Save changes
↓
Success

## 17. Payment method management

Entry
↓
Payment methods / Subscription
↓
Add payment method
↓
Enter card details
↓
Save
↓
Payment method available for future checkout

## 18. Family membership management

Entry
↓
Subscriptions
↓
Select family membership
↓
Add new member
↓
Enter member details
↓
Save
↓
Family member list updated

## 19. Verification flow (Doctor)

Entry
↓
Doctor account created
↓
Hospital verification pending
↓
Wait for approval (TBD)
↓
Transition to approved access or rejection path

## Unresolved flow decisions

- Exact Book Now behavior for unauthenticated visitors
- Appointment cancellation policy and refund conditions
- Leave approval and appointment conflict resolution
- Family member booking and access rights
- Verification rejection and remediation flow
- Exact doctor desktop workflow sequence
