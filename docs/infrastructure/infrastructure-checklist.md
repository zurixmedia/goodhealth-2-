# GoodHealth Infrastructure Checklist

## Database

Status: Not Configured

Provider:
Provider decision required

Required credentials:
DATABASE_URL

Used by:

- Authentication
- User/profile data
- Patients and doctors
- Appointments
- Subscriptions
- Payments
- Messaging/calls

Required before:

- Backend implementation
- Data schema design

## Authentication

Status: Not Configured

Provider:
Provider decision required

Required credentials:
AUTH_SECRET
AUTH_PROVIDER_URL (if external)
AUTH_CLIENT_ID (if external)
AUTH_CLIENT_SECRET (if external)

Used by:

- Sign in / sign up
- Password recovery
- Role-aware access
- Session management

Required before:

- Auth flows
- Protected backend APIs

## File/Object Storage

Status: Not Configured

Provider:
Provider decision required

Required credentials:
STORAGE_BUCKET
STORAGE_REGION
STORAGE_ACCESS_KEY_ID
STORAGE_SECRET_ACCESS_KEY

Used by:

- Profile images
- Media uploads (future)

Required before:

- File upload features

## Email

Status: Not Configured

Provider:
Provider decision required

Required credentials:
EMAIL_API_KEY
EMAIL_FROM_ADDRESS

Used by:

- Password recovery
- Notifications
- Verification emails

Required before:

- Auth recovery flows
- Email notifications

## SMS

Status: Not Configured

Provider:
Provider decision required

Required credentials:
SMS_API_KEY
SMS_API_SECRET
SMS_SENDER_ID

Used by:

- OTP / verification codes (if SMS enabled)

Required before:

- SMS-based verification

## Payments

Status: Not Configured

Provider:
Provider decision required

Required credentials:
PAYMENT_SECRET_KEY
PAYMENT_PUBLIC_KEY

Used by:

- Subscription checkout
- Payment method management
- Payment history

Required before:

- Subscription implementation
- Checkout flows

## Notifications

Status: Not Configured

Provider:
Provider decision required

Required credentials:
NOTIFICATIONS_API_KEY

Used by:

- In-app notification delivery
- Email/SMS alerts

Required before:

- Notification system implementation

## Messaging

Status: Not Configured

Provider:
Provider decision required

Required credentials:
MESSAGING_API_KEY

Used by:

- Doctor-patient messaging

Required before:

- Messaging implementation

## Telehealth/Video

Status: Not Configured

Provider:
Provider decision required

Required credentials:
VIDEO_API_KEY
VIDEO_API_SECRET

Used by:

- Call / telehealth sessions

Required before:

- Call implementation

## Analytics

Status: Not Configured

Provider:
Provider decision required

Required credentials:
ANALYTICS_API_KEY

Used by:

- Usage and appointment analytics

Required before:

- Analytics dashboards

## Monitoring

Status: Not Configured

Provider:
Provider decision required

Required credentials:
MONITORING_API_KEY

Used by:

- Service health and performance

Required before:

- Runtime monitoring

## Error Tracking

Status: Not Configured

Provider:
Provider decision required

Required credentials:
ERROR_TRACKING_API_KEY

Used by:

- Error reporting
- Crash logs

Required before:

- Production rollout

## Deployment

Status: Not Configured

Provider:
Provider decision required

Required credentials:
DEPLOYMENT_TOKEN

Used by:

- Hosting application
- CI/CD pipelines

Required before:

- Production deployments

## Domain/DNS

Status: Not Configured

Provider:
Provider decision required

Required credentials:
DNS_PROVIDER_API_KEY
DOMAIN_NAME

Used by:

- Public website domain
- Email verification domains

Required before:

- Public launch
