# Form Behavior

## Sign-up form

- Fields: email, password, optional name, role if applicable
- Validation: email format, password policy, duplicate email check
- Success: account created; follow on to sign-in or role-specific onboarding
- Failure: validation errors and duplicate-account error
- Persistence: server-side user creation and role assignment

## Sign-in form

- Fields: email, password
- Validation: existing account, password verification
- Success: session creation
- Failure: invalid credentials
- Redirect: role-aware application boundary

## Password reset request

- Fields: email
- Validation: known user only
- Success: token generated and stored
- Failure: no user found or invalid request

## Password reset completion

- Fields: new password, token
- Validation: password policy and valid token
- Success: password updated and session replaced or re-established if necessary
- Failure: expired or invalid token

## Profile update forms

- Fields: profile metadata defined by domain model
- Validation: field-specific validation by backend and schema rules
- Persistence: `Profile` and related patient/doctor profile records

## Appointment booking form

- Fields: hospital, doctor, date/time, notes, mode, reason
- Validation: availability and authorization checks
- Success: appointment created
- Failure: unavailable slot or permission denial

## Subscription and payment forms

- Fields: plan selection, payment method, confirmation data
- Validation: plan exists, payment method valid, user authorized
- Success: subscription created or updated
- Failure: failed payment, expired plan, or invalid account state

## Messaging forms

- Fields: message content, target conversation
- Validation: conversation access and participants
- Success: message stored and displayed
- Failure: unauthorized access or failed send
