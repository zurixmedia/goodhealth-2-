# Doctor UX Flows

## Doctor app entry

### Starting screen

- Sign-in or doctor-protected route

### User goal

- access doctor-specific workflow screens

### Role requirement

- doctor role only

### Success

- session established and doctor dashboard or route boundary is accessible

### Failure

- wrong role, invalid session, or inactive account causes authz denial

## Dashboard flow

### Starting screen

- doctor dashboard summary

### User goal

- review schedule, patients, statuses, and activity

### Screens involved

- dashboard summary cards
- appointment list or patient summary
- communication summary

### Success state

- doctor can navigate to appointment, message, patient, or profile flows

## Appointment workflows

### Supported by architecture

- Appointment model with patient, doctor, hospital, status, mode, notes, reason

### User goal

- review, manage, or act on appointments

### Actions

- view upcoming or pending appointments
- access patient details
- confirm or update status
- cancel or reschedule if supported by domain logic

### Desktop/mobile behavior

- Desktop allows more dense workflow summary and side info
- Mobile uses compact stacked views and clear state badges

## Patient-related views

### Supported by architecture

- patient data relationship exists in appointment domains and profile boundaries

### User goal

- access patient context while managing a visit or follow-up

### Actions

- review patient details
- check visit metadata
- open messaging or call context from appointment record

## Availability and leave

### Supported by architecture

- Availability model
- LeaveRequest model

### User goal

- manage schedule availability, leave requests, and doctor availability

### Success state

- availability or leave request status reflects approved or pending state

## Messaging and calls

### Supported by architecture

- Message model, Conversation model, Call model, CallParticipant model

### User goal

- communicate with patient or team

### Actions

- read conversation list
- compose message
- enter call session
- end call

### Failure state

- unavailable session or unauthorized access

### UI status

- reference evidence supports communication states, but detailed final screen-level requirements remain partly inferred

## Profile and verification

### Starting screen

- doctor profile or verification state

### Goal

- review hospital, specialisation, verification status, and profile completeness

### States

- PENDING
- APPROVED
- REJECTED
- NEEDS_CORRECTION

### Desktop vs mobile

- Desktop uses broader detail layout
- Mobile uses compact metadata and state presentation
