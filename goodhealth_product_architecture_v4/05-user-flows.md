# 05 — User Flows

## Flow 1 — Public visitor to account

```text
Landing Page
   │
   ├── Sign In ───────────────→ Sign In
   │
   ├── Sign Up for Free ──────→ Create Account
   │                              │
   │                              └── onboarding/verification
   │
   └── Book Now ──────────────→ Booking entry
                                  │
                                  └── authentication if required
```

The exact Book Now behavior is a product decision that must be confirmed.

## Flow 2 — Doctor sign in

```text
Sign In
  ↓
Enter email/password
  ↓
Submit
  ├── valid → Doctor application
  ├── incorrect password → inline error
  └── invalid email → inline error
```

The reference shows the two invalid states visually.

## Flow 3 — Doctor password recovery

```text
Sign In
  ↓
Forgot Password
  ↓
Enter/recover account
  ↓
Code/OTP
  ↓
Reset Password
  ↓
Return to authentication
```

The exact resend/expiry behavior is TBD.

## Flow 4 — Doctor account creation

```text
Create Account
  ↓
First name
  ↓
Last name
  ↓
Email
  ↓
Password
  ↓
Hospital
  ↓
Terms + Privacy acknowledgement
  ↓
Create Account
  ↓
Hospital Verification Pending
```

The reference explicitly shows hospital verification as a pending state.

## Flow 5 — Doctor appointments

```text
Dashboard
  ↓
Today's Appointments
  ↓
Appointment card
  ↓
View Details
  ↓
Patient / appointment context
  ├── physical appointment
  └── virtual appointment
```

Exact appointment-detail actions are TBD where not shown.

## Flow 6 — Doctor availability

```text
Calendar
  ↓
View available days
  ↓
Select date
  ↓
Select time
  ↓
Save availability
```

## Flow 7 — Doctor leave

```text
Calendar
  ↓
Apply for Leave
  ↓
From
  ↓
To
  ↓
Reason
  ↓
Submit
```

The final product must define whether leave is immediately applied, pending approval, or blocked by existing appointments.

## Flow 8 — Doctor communication

```text
Appointments / Patients
  ↓
Patient / conversation
  ↓
Messages
  ↓
Send message
```

The reference also shows a call flow:

```text
Patient
  ↓
Call
  ↓
Calling...
  ↓
Call ongoing
  ↓
Call ends
  ↓
Call History
```

## Flow 9 — Profile/settings

```text
Profile
  ├── Edit profile
  ├── Hospital
  ├── Notification settings
  ├── Login history
  ├── Password management
  └── Delete account
```

## UX rule

Every flow must answer:
- Where did the user come from?
- What is the user trying to accomplish?
- What happens after success?
- What happens on failure?
- Can the user safely go back?
- What data is persisted?
- What permissions are required?

## Flow 10 — Patient sign-up and onboarding

The Patient Desktop reference shows a multi-step registration path:

```text
Sign In
  ↓
Create an account
  ↓
Account details
  ↓
Date of birth / additional account information
  ↓
Choose your plan
  ├── Single Membership
  └── Family/Friends Membership
        ↓
      Add new member(s)
  ↓
Plan details / confirmation
  ↓
Payment
  ↓
Health-information questionnaire
  ↓
Account Created Successfully
  ↓
Patient Dashboard
```

The exact validation rules and whether every account must complete payment before health questions are submitted are product decisions.

## Flow 11 — Patient appointment booking

```text
Patient Dashboard
  ↓
New Appointment
  ↓
Search hospital by name/location
  ↓
Hospital results
  ↓
Select hospital
  ↓
Select doctor
  ↓
Choose date
  ↓
Choose time
  ↓
Review/confirm
  ↓
Appointment booked successfully
```

Alternative branch:

```text
Search
  ↓
No result found
  ↓
Adjust search / try again
```

## Flow 12 — Patient rescheduling

```text
Manage Appointments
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
Updated appointment
```

The reference visually includes a date/time selection modal for this workflow.

## Flow 13 — Patient subscription management

```text
Subscriptions
  ├── No active subscription
  │     ↓
  │   Choose/subscribe
  │
  ├── Single membership
  │     ├── manage
  │     ├── cancel
  │     └── payment method
  │
  └── Family membership
        ├── manage
        ├── cancel
        ├── add/remove member
        └── payment method
```

## Flow 14 — Patient payment method

```text
Profile / Subscription
  ↓
Payment Method
  ↓
Add Payment Method
  ↓
Card details
  ↓
Save
  ↓
Payment method available for future checkout
```

The reference also shows a payment-success state.

## Flow 15 — Patient profile

```text
Profile
  ├── Edit profile
  ├── Upload/remove profile picture
  ├── Update payment method
  ├── Notification settings
  ├── Newsletter
  ├── Login history
  ├── Change password
  └── Delete account
```

## Shared role-selection flow — confirmed

```text
Welcome / Hello There → Create an account → Are you a?
                                  ├→ Doctor → Doctor onboarding
                                  └→ Patient → Patient onboarding
```

## Patient appointment flow

```text
Dashboard → New Appointment → Hospital search → Select hospital → Select doctor → Choose date → Choose time → Confirm → Booking success → Upcoming appointments
```
Alternative: search → no result → try again.

## Patient subscription/payment flow

```text
Choose plan → Single/Family → Plan details → Payment → Payment successful → Account/Dashboard
```
Family branch: Family plan → Add member → Member list → continue onboarding/payment.
