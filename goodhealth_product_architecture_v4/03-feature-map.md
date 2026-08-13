# 03 — Feature Map

## A. Public website

### Home
The supplied landing reference contains:
- hero/value proposition
- Book Now CTA
- convenience/trust/value indicators
- About Us
- Purpose
  - Mission
  - Vision
- Complete Coverage / medical specialties
  - Dentistry
  - Optometry
  - Cardiology
  - Pediatrics
  - Orthopedics
  - Dermatology
- Pricing
  - Single Membership
  - Family Membership
- testimonials
- FAQ
- footer/contact/newsletter/social links

### Public navigation
The reference shows:
- Home
- About Us
- Contact Us
- Sign In
- Sign Up for Free

Exact route naming can be standardized during implementation.

## B. Authentication

Doctor mobile reference contains:
- Sign In
- email field
- password field
- stay signed in
- forgot password
- social sign-in options shown in the design
- invalid email state
- incorrect password state
- Forgot Password
- code/OTP step
- Reset Password
- Create an account
- hospital field
- terms/privacy acknowledgement
- Hospital Verification Pending

The exact authentication provider strategy is TBD.

## C. Doctor application

### Dashboard / appointment summary
- total appointments
- upcoming
- cancelled
- today's appointments
- view all
- appointment cards
- appointment mode: physical/virtual
- appointment status
- view details
- notification area

### Patient information
Reference shows patient detail data including:
- name
- age
- blood group
- genotype
- date/time
- allergies

The product must determine which clinical fields are actually required and what the doctor's authorization permits.

### Calendar
- available days
- available time slots
- apply for leave
- view calendar
- date selection
- time selection
- days on leave

### Leave
- leave application
- from
- to
- reason
- submission

### Profile
- profile completion indicator
- name
- email
- subscription
- edit profile
- first name
- last name
- phone number
- contact address
- email address
- location
- save changes

### Hospital
- associated hospital
- change hospital
- hospital verification pending

### Settings
- notification settings
- email notification
- newsletter
- security settings
- login history
- password management
- delete account

### Appointments
- all appointments
- patient
- date
- time
- physical/virtual mode
- view details

### Calls
- call history
- patient
- date/time
- duration
- calling state
- ongoing call state

### Messaging
Reference contains a doctor/patient conversation with:
- back navigation
- message history
- timestamps
- prescription/instruction message content

The actual clinical messaging policy must be defined before implementation.

## D. Patient application

Patient mobile and desktop are confirmed by the user, but their detailed feature map must be extracted from those references before implementation.

## E. Doctor desktop

Confirmed as a separate design branch by the user. Detailed screen inventory: TBD from the desktop reference.

## F. Patient desktop

Confirmed as a separate design branch by the user. Detailed screen inventory: TBD from the desktop reference.

## G. Patient desktop — confirmed feature map

### Authentication / onboarding
- Sign In
- Create an account
- Sign-up step 1
- Sign-up step 2 / date of birth
- Forgot Password / verification code
- Reset Password
- Account Created Successfully

### Subscription onboarding
- Choose your plan
- Single Membership
- Family/Friends Membership
- Plan details
- Add new member
- Family member list
- Payment
- Health-information questionnaire
- Account creation completion

### Dashboard
- Welcome message
- Onboarding/profile completion
- New Appointment
- Complete Profile
- Manage Subscription
- Upcoming Appointments
- Notifications
- Stay Updated / newsletter area

### Appointment booking
- New Appointment Booking
- Search hospital by name/location
- Hospital result list
- Hospital selection
- Doctor selection
- Date selection
- Time selection
- No-result state
- Booking confirmation
- Booking success

### Appointment management
- Manage Your Appointments
- Search/filter
- Upcoming appointments
- Appointment history
- Appointment analytics
- Reschedule
- Cancel
- Empty upcoming state
- Empty appointment-history state
- Date/time rescheduling modal

### Analytics
- Your Activity Overview
- Total appointments
- Appointment-over-time chart
- Appointment cancellation chart
- Recent activity
- Recommendations

### Subscription
- No active subscription state
- Single Membership Plan
- Family Membership Plan
- Upgrade/cancel/manage actions
- Active member count
- Family member management
- Payment method
- Payment history
- Receipt access/download concept
- Add Payment Method

### Profile
- Profile completion percentage
- Profile photo upload/remove
- Personal details
- Payment method
- Notification settings
- Newsletter
- Login history
- Password management
- Delete account

## Patient desktop design-state examples

The reference explicitly shows alternate states for:
- upcoming appointments present vs empty
- appointment history present vs empty
- subscription active vs no active subscription
- single vs family subscription
- payment method present vs absent
- profile photo present vs absent
- profile completion at different percentages
- payment success
- appointment booking success
- search returning no results

## Patient mobile — confirmed

Entry/auth: Welcome, role selection, Sign In, Create Account, Forgot Password, verification code, Reset Password, Account Created.

Onboarding: account details, DOB, plan selection, Single Membership, Family/Friends Membership, family member addition, payment, health-information questions, Payment Successful.

App: Dashboard, upcoming appointments, appointment history, new appointment booking, hospital search/no-result, doctor selection, date/time selection, booking confirmation/success, rescheduling, cancellation, subscription management, payment method, payment history, profile, notification settings, login history, password management, delete account, activity/analytics.

Visible states include empty upcoming appointments, empty history, no search result, booking success, payment success, active/inactive subscription, payment method present/absent, and profile-completion states.
