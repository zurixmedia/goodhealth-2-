# 09 — States and Business Rules

## Why this document exists

Healthcare workflows cannot be designed only around successful screens. Every important workflow needs explicit states and transition rules.

## Authentication states

```text
Signed out
  ↓
Credentials entered
  ├── invalid email
  ├── incorrect password
  └── authenticated
```

Password recovery:

```text
Requested
  ↓
Code sent
  ├── valid
  ├── invalid
  └── expired
  ↓
Password reset
```

## Doctor verification

The reference explicitly shows:

```text
Account created
  ↓
Hospital verification pending
```

The design says the hospital needs to verify the doctor's association and indicates that this may take up to three business days.

Required final states should be defined as:

```text
Pending
Approved
Rejected
Needs correction
```

Only Pending is directly represented in the supplied design.

## Appointment states

The doctor reference visibly uses:
- Upcoming
- Cancelled
- Confirmed
- Physical
- Virtual

The complete lifecycle should be explicitly defined before backend implementation.

Potential additional states are **not automatically approved**; they must be product decisions.

## Availability rules

The doctor reference shows:
- available days
- available time slots
- leave days
- date/time selection

The product must define:
- whether availability repeats
- timezone handling
- minimum slot duration
- overlap prevention
- booking cutoff
- changes after a patient books
- leave conflicts

## Leave rules

At minimum:
- from date
- to date
- reason

Must define:
- whether leave requires approval
- whether existing appointments are affected
- whether leave can overlap existing leave
- whether past dates are allowed

## Profile rules

The reference shows:
- profile completion
- editable personal details
- hospital association
- notification settings
- security settings
- account deletion

Sensitive account changes should require appropriate confirmation/re-authentication where necessary.

## Clinical information

The patient-detail reference contains sensitive-looking health information such as:
- blood group
- genotype
- allergies

These fields must be treated as protected data.

The product must define:
- who may access each field
- whether the patient can edit it
- audit requirements
- retention rules
- whether the doctor can export/share it

Do not expose clinical data merely because it appears in a UI mockup.

## Communication rules

The reference shows:
- messaging
- prescription/instruction-style communication
- calls
- call history

Before production, define:
- who can message whom
- when messaging becomes available
- whether messages are part of a clinical record
- attachment support
- call recording policy
- call-history retention
- emergency handling
- auditability

## Destructive actions

Delete account must require:
- explicit confirmation
- clear explanation of consequences
- appropriate authentication
- backend enforcement

Exact deletion/anonymization policy is TBD.

## Patient-specific states confirmed by the reference

### Onboarding
- account creation in progress
- account created successfully

### Subscription
- no active subscription
- single membership
- family membership
- payment method missing
- payment method available
- payment history available
- payment success

### Profile
- profile partially complete
- profile more complete
- profile photo present
- profile photo absent

### Appointments
- upcoming appointments present
- no upcoming appointments
- appointment history present
- no appointment history
- search results
- no search results
- booking selection in progress
- booking success

### Booking availability

The UI demonstrates:
- hospital search
- hospital selection
- doctor selection
- date selection
- time selection

The backend must be authoritative for actual availability and must re-check availability when the booking is submitted.

### Family membership

The UI establishes:
- family plan
- member count
- add member
- remove member

The final product must define member eligibility, identity, and access rules before implementation.

### Health information

The onboarding questionnaire asks for:
- blood group
- genotype
- known allergies
- chronic medical conditions
- family history
- recent concerning symptoms

These are sensitive health data. The implementation must use explicit authorization, secure storage, and minimal disclosure.

The questionnaire wording should be treated as product copy from the supplied reference; its medical/legal requirements need separate validation before production.

## Shared onboarding boundary

The Patient Mobile source confirms role selection during account creation. Persist the selected role through onboarding and enforce the resulting authorization server-side.

## Patient mobile states confirmed

Account: new, created successfully. Payment: entry, successful. Booking: searching, no result, selection, confirmation, success. Appointments: upcoming, empty, history, empty history, rescheduling. Subscription: no active, single, family, members, payment method present/absent, payment history. Exact backend transition rules remain product decisions where the designs do not specify them.
