# Domain Architecture

## Bounded contexts

- **Identity**: users, roles, authentication, verification
- **Scheduling**: availability, calendars, appointments, rescheduling
- **Messaging**: conversations, attachments, read receipts
- **Telehealth**: call sessions, recordings (if enabled), signaling
- **Billing**: subscriptions, invoices, payment methods
- **Notifications**: in-app events, email, optional push/SMS
- **Admin**: operational controls, audits, reports

## Core domain entities (high level)

- `User` (id, role, profile)
- `Profile` (user_id, display_name, avatar)
- `Clinic` (id, name, address)
- `Appointment` (id, patient_id, doctor_id, start_at, end_at, status)
- `Message` (id, conversation_id, sender_id, body, attachments)
- `Subscription` (id, user_id, plan_id, status)
- `CallSession` (id, appointment_id, provider_session_id, started_at, ended_at)

## Aggregates and ownership

- `User` aggregate with `Profile` and `Subscription`
- `Appointment` owns scheduling state and references `User` and `Clinic`
- `Conversation` aggregate holds `Messages` and participant metadata

## Domain rules

- Appointment cancellation windows and refund rules must be specified in `09-states-and-business-rules.md`
- Doctor verification gates appointment publishing for public bookings

## Integration points

- Billing interacts with Payments provider for subscription lifecycle
- Telehealth interacts with the chosen video provider for session setup
- Notifications publish events consumed by frontend and email service

## Next steps for implementers

- Produce a detailed entity relationship diagram (ERD) before migrations
- Define domain events and idempotency behaviors for async flows
