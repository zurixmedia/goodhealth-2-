# Human Setup Required

## Purpose

List the services and credentials the project owner must provide before implementation can proceed.

## Required now

### 1. Database provider

- Why GoodHealth needs it: persistent storage for users, profiles, appointments, subscriptions, payments, and messaging.
- What account/provider is required: any supported relational or managed database provider (PostgreSQL, MySQL, etc.).
- What credentials/configuration are needed: `DATABASE_URL`.
- Where values must be stored: environment variables or secret manager.
- Phase: backend implementation.

### 2. Authentication provider or secret management

- Why GoodHealth needs it: secure session and token management for sign in/sign up, password recovery, and role-aware access.
- What account/provider is required: either internal auth implementation with `AUTH_SECRET` or an external auth provider account.
- What credentials/configuration are needed: `AUTH_SECRET`, optionally `AUTH_PROVIDER_URL`, `AUTH_CLIENT_ID`, `AUTH_CLIENT_SECRET`.
- Where values must be stored: environment variables or secret manager.
- Phase: auth and protected API implementation.

### 3. Email provider

- Why GoodHealth needs it: password recovery, verification, notifications, and account-related emails.
- What account/provider is required: any email API provider (SendGrid, Mailgun, SES, etc.).
- What credentials/configuration are needed: `EMAIL_API_KEY`, `EMAIL_FROM_ADDRESS`.
- Where values must be stored: environment variables or secret manager.
- Phase: auth recovery and notification implementation.

### 4. Deployment environment

- Why GoodHealth needs it: host the frontend and backend, manage environment variables, and deploy changes.
- What account/provider is required: any deployment platform (Vercel, Netlify, AWS, Azure, etc.).
- What credentials/configuration are needed: `DEPLOYMENT_TOKEN` and platform-specific settings.
- Where values must be stored: deployment platform secret store.
- Phase: deployment setup.

## Required later

### 1. Payment provider

- Why GoodHealth needs it: subscription checkout and payment method management.
- What account/provider is required: payment processor (Stripe, PayPal, etc.).
- What credentials/configuration are needed: `PAYMENT_PUBLIC_KEY`, `PAYMENT_SECRET_KEY`.
- Where values must be stored: environment variables or secret manager.
- Phase: subscription and checkout implementation.

### 2. SMS provider

- Why GoodHealth needs it: OTP and SMS notifications if SMS verification is enabled.
- What account/provider is required: SMS provider (Twilio, Nexmo, etc.).
- What credentials/configuration are needed: `SMS_API_KEY`, `SMS_API_SECRET`, `SMS_SENDER_ID`.
- Where values must be stored: environment variables or secret manager.
- Phase: SMS verification and notifications.

### 3. Storage provider

- Why GoodHealth needs it: profile images and any file uploads.
- What account/provider is required: object storage provider (AWS S3, Azure Blob, Google Cloud Storage, etc.).
- What credentials/configuration are needed: `STORAGE_BUCKET`, `STORAGE_REGION`, `STORAGE_ACCESS_KEY_ID`, `STORAGE_SECRET_ACCESS_KEY`.
- Where values must be stored: environment variables or secret manager.
- Phase: file upload and media handling.

### 4. Telehealth/video provider

- Why GoodHealth needs it: call and telehealth session support.
- What account/provider is required: video/call provider (Twilio Programmable Video, Vonage, Jitsi backend, etc.).
- What credentials/configuration are needed: `VIDEO_API_KEY`, `VIDEO_API_SECRET`.
- Where values must be stored: environment variables or secret manager.
- Phase: calls implementation.

### 5. Notifications provider

- Why GoodHealth needs it: in-app and push notification delivery.
- What account/provider is required: notification service or custom messaging system.
- What credentials/configuration are needed: `NOTIFICATIONS_API_KEY`.
- Where values must be stored: environment variables or secret manager.
- Phase: notifications implementation.

### 6. Monitoring and error tracking

- Why GoodHealth needs it: track runtime issues and monitor performance.
- What account/provider is required: monitoring provider (Datadog, New Relic, etc.) and/or error tracking provider (Sentry).
- What credentials/configuration are needed: `MONITORING_API_KEY`, `ERROR_TRACKING_API_KEY`.
- Where values must be stored: environment variables or secret manager.
- Phase: production readiness.

## Optional

### 1. Analytics provider

- Why GoodHealth needs it: product analytics and usage reporting.
- What account/provider is required: analytics provider (Google Analytics, Segment, etc.).
- What credentials/configuration are needed: `ANALYTICS_API_KEY`.
- Where values must be stored: environment variables or build-time public config.
- Phase: analytics dashboards.

### 2. Domain/DNS provider

- Why GoodHealth needs it: configure the public website domain and email DNS records.
- What account/provider is required: DNS provider or registrar.
- What credentials/configuration are needed: `DNS_PROVIDER_API_KEY`, `DOMAIN_NAME`.
- Where values must be stored: environment variables or deployment platform.
- Phase: public launch.
