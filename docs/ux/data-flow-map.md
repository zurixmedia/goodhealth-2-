# Data Flow Map

## Core pattern

USER
↓
UI
↓
SERVER ACTION / API
↓
SERVICE LOGIC
↓
PRISMA
↓
POSTGRESQL
↓
RESPONSE
↓
UI STATE

## Authentication data flow

- User submits sign-in form
- UI calls auth API
- Service validates credentials against `User` and password hash
- Prisma reads `User` and related `UserRole` records
- PostgreSQL returns auth data
- Response sends safe user payload and session token
- UI sets authenticated state in session / app shell

## Appointment data flow

- Patient or doctor initiates appointment action
- UI submits appointment selection and form payload
- Server validates role and availability
- Prisma writes or reads `Appointment`, `DoctorProfile`, `PatientProfile`, `Hospital`
- PostgreSQL persists appointment status and metadata
- UI displays success, confirmation, or failure state

## Subscription data flow

- User selects plan or manages subscription
- UI posts plan/payment data to server
- Server validates user and plan existence
- Prisma reads and writes `MembershipPlan`, `Subscription`, `PaymentMethod`, `PaymentHistory` where applicable
- PostgreSQL persists plan status and history
- UI updates billing or subscription state

## Messaging and call data flow

- User opens conversation or call entry
- Server validates user access to conversation or appointment
- Prisma reads/writes `Conversation`, `Message`, `Call`, `CallParticipant`
- UI updates message list or call state

## Data ownership notes

- Patient-owned data: patient profile, subscriptions, appointment bookings, health information, payment data
- Doctor-owned data: availability, leave requests, doctor profile, verification, appointment management
- System-owned data: session tokens, password reset tokens, email verification tokens
- Shared domain data: hospitals and appointments involve both patient and doctor roles
