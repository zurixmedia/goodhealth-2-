# 06 — Screen Inventory

## Status legend

- **CONFIRMED** — visible in supplied reference or explicitly stated by user.
- **INFERRED** — structurally necessary but exact UI is not established.
- **TBD** — requires the missing reference/product decision.

## Public screens

| ID | Surface | Screen | Status | Source |
|---|---|---|---|---|
| PUB-01 | Web | Home/Landing | CONFIRMED | Desktop Landing Page.svg |
| PUB-02 | Web | About | CONFIRMED | Landing navigation/content |
| PUB-03 | Web | Contact | CONFIRMED | Landing navigation |
| PUB-04 | Web | Pricing | CONFIRMED | Landing content |
| PUB-05 | Web | FAQ | CONFIRMED | Landing content |
| PUB-06 | Web | Coverage/Services | CONFIRMED | Landing content |

## Authentication screens

| ID | Role | Screen | Status | Source |
|---|---|---|---|---|
| AUTH-01 | Doctor | Sign In | CONFIRMED | Doctor Mobile SVG |
| AUTH-02 | Doctor | Invalid Email | CONFIRMED | Doctor Mobile SVG |
| AUTH-03 | Doctor | Incorrect Password | CONFIRMED | Doctor Mobile SVG |
| AUTH-04 | Doctor | Forgot Password | CONFIRMED | Doctor Mobile SVG |
| AUTH-05 | Doctor | Code/OTP | CONFIRMED | Doctor Mobile SVG |
| AUTH-06 | Doctor | Reset Password | CONFIRMED | Doctor Mobile SVG |
| AUTH-07 | Doctor | Create Account | CONFIRMED | Doctor Mobile SVG |
| AUTH-08 | Doctor | Hospital Verification Pending | CONFIRMED | Doctor Mobile SVG |

## Doctor mobile

| ID | Screen | Status |
|---|---|---|
| DOC-M-01 | Appointment Summary / Dashboard | CONFIRMED |
| DOC-M-02 | Notifications | CONFIRMED |
| DOC-M-03 | Patient Details | CONFIRMED |
| DOC-M-04 | Calendar / Availability | CONFIRMED |
| DOC-M-05 | Date & Time Selection | CONFIRMED |
| DOC-M-06 | Leave Application | CONFIRMED |
| DOC-M-07 | Profile | CONFIRMED |
| DOC-M-08 | Edit Profile | CONFIRMED |
| DOC-M-09 | Hospital Settings | CONFIRMED |
| DOC-M-10 | Notification Settings | CONFIRMED |
| DOC-M-11 | Security / Login History | CONFIRMED |
| DOC-M-12 | Password Management | CONFIRMED |
| DOC-M-13 | Delete Account action | CONFIRMED |
| DOC-M-14 | All Appointments | CONFIRMED |
| DOC-M-15 | Call History | CONFIRMED |
| DOC-M-16 | Calling State | CONFIRMED |
| DOC-M-17 | Ongoing Call State | CONFIRMED |
| DOC-M-18 | Message Conversation | CONFIRMED |

## Other branches

| Branch | Status |
|---|---|
| Patient mobile | CONFIRMED by user; reference not supplied in this pass |
| Patient desktop | CONFIRMED by user; reference not supplied in this pass |
| Doctor desktop | CONFIRMED by user; reference not supplied in this pass |
| Admin/operations | TBD |

## Screen implementation rule

Each screen record in the future should additionally contain:

```text
Screen ID
Role
Platform
Route
Entry points
Exit points
Primary task
Data required
API dependencies
Permissions
Loading state
Empty state
Error state
Success state
Design reference
Reusable components
Analytics/events
```

## Patient desktop screen inventory — CONFIRMED

| ID | Screen | Status |
|---|---|---|
| PAT-D-01 | Sign In | CONFIRMED |
| PAT-D-02 | Create Account — step 1 | CONFIRMED |
| PAT-D-03 | Create Account — step 2 / DOB | CONFIRMED |
| PAT-D-04 | Forgot Password / verification code | CONFIRMED |
| PAT-D-05 | Reset Password | CONFIRMED |
| PAT-D-06 | Choose Your Plan — comparison | CONFIRMED |
| PAT-D-07 | Choose Your Plan — selected plan | CONFIRMED |
| PAT-D-08 | Plan Details | CONFIRMED |
| PAT-D-09 | Add New Member — initial | CONFIRMED |
| PAT-D-10 | Add New Member — member list | CONFIRMED |
| PAT-D-11 | Payment / checkout | CONFIRMED |
| PAT-D-12 | Health-information questionnaire | CONFIRMED |
| PAT-D-13 | Account Created Successfully | CONFIRMED |
| PAT-D-14 | Dashboard — populated | CONFIRMED |
| PAT-D-15 | Dashboard — no upcoming appointments | CONFIRMED |
| PAT-D-16 | Dashboard — no upcoming appointments / alternate state | CONFIRMED |
| PAT-D-17 | New Appointment Booking — populated | CONFIRMED |
| PAT-D-18 | Doctor selection during booking | CONFIRMED |
| PAT-D-19 | Booking selection modal / doctor list | CONFIRMED |
| PAT-D-20 | Appointment Booking Success | CONFIRMED |
| PAT-D-21 | New Appointment Booking — no results | CONFIRMED |
| PAT-D-22 | Manage Your Appointments — populated | CONFIRMED |
| PAT-D-23 | Choose Date / Choose Time modal | CONFIRMED |
| PAT-D-24 | Upcoming Appointments | CONFIRMED |
| PAT-D-25 | Manage Appointments — empty/history state | CONFIRMED |
| PAT-D-26 | Your Activity Overview | CONFIRMED |
| PAT-D-27 | Manage Subscription — no active subscription | CONFIRMED |
| PAT-D-28 | Manage Subscription — single membership | CONFIRMED |
| PAT-D-29 | Manage Subscription — single membership with payment history | CONFIRMED |
| PAT-D-30 | Manage Subscription — family membership | CONFIRMED |
| PAT-D-31 | Manage Subscription — family membership/member management | CONFIRMED |
| PAT-D-32 | Subscription — payment history | CONFIRMED |
| PAT-D-33 | Add Payment Method | CONFIRMED |
| PAT-D-34 | Your Profile — populated/profile photo | CONFIRMED |
| PAT-D-35 | Your Profile — no profile photo/partial completion | CONFIRMED |
| PAT-D-36 | Payment Successful | CONFIRMED |

Note: some screens are visual variants/states of the same route rather than separate routes. The implementation should model them as states where appropriate.

## Patient mobile inventory — confirmed

PAT-M-01 Welcome/Hello There; PAT-M-02 Create Account role selection; PAT-M-03 Sign In; PAT-M-04 Create Account; PAT-M-05 Date of Birth; PAT-M-06 Forgot Password; PAT-M-07 Verification Code; PAT-M-08 Reset Password; PAT-M-09 Choose Plan; PAT-M-10 Single Membership; PAT-M-11 Family/Friends Membership; PAT-M-12 Your Plan; PAT-M-13 Add New Member; PAT-M-14 Payment; PAT-M-15 Health Information; PAT-M-16 Account Created; PAT-M-17 Payment Successful; PAT-M-18 Dashboard; PAT-M-19 Dashboard empty upcoming; PAT-M-20 New Appointment; PAT-M-21 Hospital no-result; PAT-M-22 Doctor selection; PAT-M-23 Choose Date; PAT-M-24 Choose Time; PAT-M-25 Booking confirmation; PAT-M-26 Booking success; PAT-M-27 Upcoming Appointments; PAT-M-28 Appointment History; PAT-M-29 Reschedule date/time; PAT-M-30 Activity/Analytics; PAT-M-31 Subscription no active; PAT-M-32 Single Membership; PAT-M-33 Family Membership; PAT-M-34 Family Members; PAT-M-35 Payment Method; PAT-M-36 Payment History; PAT-M-37 Profile; PAT-M-38 Notification Settings; PAT-M-39 Login History; PAT-M-40 Password Management; PAT-M-41 Delete Account.

These are screen/state identifiers; visual variants should be implemented as states where appropriate rather than duplicate routes.
