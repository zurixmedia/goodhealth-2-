# Patient UX Flows

## Patient app entry

### Starting screen

- Public sign-in or sign-up path

### User goal

- Access patient-specific functionality

### Required data

- account identity
- role membership
- session state

### Success state

- User enters patient-protected app boundary

### Failure state

- Missing session or wrong role denies access

## Patient onboarding and profile creation

### Supported by architecture

- Patient profile and user profile models exist.

### Evidence

- Patient mobile reference includes onboarding and plan selection patterns.
- Patient desktop reference includes profile completion states.

### Starting screen

- Patient onboarding or profile-related view

### User goal

- Complete profile and personalization data

### Actions

- supply profile details
- review family or membership information
- manage subscription details

### Success

- profile data is stored and can be used to drive downstream appointments and subscriptions

### Failure

- missing or invalid values are rejected at validation layer

## Appointment and booking flow

### Supported by architecture

- Appointment model, patient/doctor relationship, hospital relationship, status lifecycle

### Starting screen

- Appointment discovery or dashboard

### User goal

- Find, select, and confirm a doctor appointment

### Actions

- search hospital or provider
- select doctor
- select date and time
- review appointment summary
- confirm booking

### Success state

- Appointment created with `PENDING` or relevant confirmed status

### Failure state

- invalid availability, missing resource, or unauthorized user

### Cancellation

- appointment status can be cancelled according to model

### Desktop vs mobile

- Desktop: dense dashboard/list view with higher information density
- Mobile: stepwise and stacked flow

## Subscription and payment flow

### Supported by architecture

- MembershipPlan, Subscription, PaymentMethod, Payment history model presence

### Starting screen

- Membership or plan selection screen

### User goal

- enroll, manage, upgrade, or review subscription

### Actions

- choose plan
- review pricing
- complete payment method handling
- confirm status and renewal settings

### Success state

- subscription status active or trial

### Failure state

- failed payment, expired plan, or invalid payment details

### Data ownership

- patient owns subscription data and payment relationships

## Profile and settings flow

### Starting screen

- profile dashboard or settings summary

### User goal

- review or update profile information

### Actions

- update basic profile details
- access profile completion information
- manage payment methods

### Success state

- profile state persists

### Failure state

- validation or access errors

## Notifications and messages

### Supported by architecture

- notifications, conversations, messages, calls exist in schema

### UX expectation

- patient may access messaging and notification states through app screens, but the exact route layout is not finalized in the references
