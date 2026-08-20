# Provider Decisions

This document records recommended providers, alternatives, and status for every external service GoodHealth may need.

---

Service: Database
Recommended Provider: PostgreSQL (managed)
Alternative: MySQL, CockroachDB, Neon (serverless Postgres)
Why Recommended: Relational DB fits GoodHealth's relationship-heavy domain (users, patients, doctors, appointments, subscriptions). PostgreSQL is mature, reliable, and supports transactional integrity and complex queries.
Required?: Yes (for production)
Required Environment Variables:

- DATABASE_URL
  Used By: Backend services (auth, profiles, appointments, subscriptions, messaging storage)
  Implementation Phase: Backend implementation and migrations
  Account Creation Required?: NO (development can use local Postgres or a test DB; production account later)
  Decision Status: RECOMMENDED

---

Service: Authentication
Recommended Provider: In-house backend authentication (build auth into GoodHealth backend)
Alternative: Auth0, Clerk, Firebase/Auth (external providers)
Why Recommended: Healthcare product requires tight role control (doctor verification, family membership, sensitive-data access). In-house auth gives full control over role lifecycle, hospital verification flows, and custom authorization rules. External providers reduce implementation time but may complicate custom verification and role workflows.
Required?: Yes
Required Environment Variables:

- AUTH_SECRET
- AUTH_PROVIDER_URL (if integrating external)
- AUTH_CLIENT_ID
- AUTH_CLIENT_SECRET
  Used By: All authenticated frontends and backend APIs
  Implementation Phase: Authentication and authorization design and implementation
  Account Creation Required?: NO (for in-house) — external providers would require account creation if chosen
  Decision Status: RECOMMENDED (build in-house; consider external provider only if speed-to-market outweighs control)

---

Service: Email
Recommended Provider: SendGrid
Alternative: Mailgun, Amazon SES, Postmark
Why Recommended: Reliable transactional email delivery, good developer experience, and predictable webhook handling for delivery events.
Required?: Yes (for password recovery, verification, notifications)
Required Environment Variables:

- EMAIL_API_KEY
- EMAIL_FROM_ADDRESS
  Used By: Authentication (password recovery, verification), Notifications, Receipts
  Implementation Phase: Auth and notification implementation
  Account Creation Required?: NO for development (use sandbox/test mode); YES before production
  Decision Status: RECOMMENDED

---

Service: Payments
Recommended Provider: Stripe
Alternative: PayPal (Braintree), Adyen
Why Recommended: Stripe provides robust subscriptions, saved payment methods, webhooks, test mode, and widespread SDK support. Matches the subscription and membership model in the blueprint.
Required?: Yes (for subscriptions/membership billing)
Required Environment Variables:

- PAYMENT_SECRET_KEY (e.g., STRIPE_SECRET_KEY)
- PAYMENT_PUBLIC_KEY (e.g., STRIPE_PUBLISHABLE_KEY)
- PAYMENT_WEBHOOK_SECRET (for server-side webhook verification)
  Used By: Subscription checkout, billing, payment history
  Implementation Phase: Subscription and payments implementation (server-side)
  Account Creation Required?: NO for initial development (Stripe has test keys); YES before production
  Decision Status: RECOMMENDED (owner should confirm provider before production)

---

Service: Storage (object/file storage)
Recommended Provider: AWS S3 (or compatible managed object storage)
Alternative: Google Cloud Storage, Azure Blob Storage, Backblaze B2
Why Recommended: The product references include profile photos and potential media uploads. S3 is the de facto standard and supports secure signed uploads and fine-grained access control.
Required?: Yes (profile images and media)
Required Environment Variables:

- STORAGE_BUCKET
- STORAGE_REGION
- STORAGE_ACCESS_KEY_ID
- STORAGE_SECRET_ACCESS_KEY
  Used By: Profile image uploads, potential media for messages or call recordings (if enabled later)
  Implementation Phase: Profile media and file-upload implementation
  Account Creation Required?: NO for development (can use local/minio); YES before production
  Decision Status: RECOMMENDED

---

Service: SMS
Recommended Provider: OPTIONAL — NOT REQUIRED FOR INITIAL BUILD
Alternative: Twilio, Vonage (Nexmo), AWS SNS
Why/When Required: SMS is only necessary if SMS OTP/verification or SMS notifications are required by product policy. The supplied architecture documents do not mandate SMS as required for initial implementation.
Required?: OPTIONAL
Required Environment Variables:

- SMS_API_KEY
- SMS_API_SECRET
- SMS_SENDER_ID
  Used By: OTP (optional), SMS notifications
  Implementation Phase: Optional — only implemented if the owner confirms SMS is required
  Account Creation Required?: NO (unless owner decides to enable SMS)
  Decision Status: OPTIONAL / LATER

---

Service: Messaging (doctor-patient conversation)
Recommended Provider: Build in-house using backend + database (Option A)
Alternative: Pusher/Ably for presence + Sendbird/Stream/MessageBird for hosted messaging
Why Recommended: Building messaging in-house preserves data ownership and privacy (important for healthcare). Persistence, unread counts, and authorization are straightforward in a relational DB; realtime can be handled by WebSockets, server-sent events, or a lightweight pub/sub.
Required?: Yes (for product messaging feature)
Required Environment Variables (if in-house): none specifically beyond DB and AUTH
Used By: Doctor-patient messaging, notifications, conversation history
Implementation Phase: Messaging feature implementation; may integrate realtime layer once backend exists
Account Creation Required?: NO for in-house option; external providers would require accounts
Decision Status: RECOMMENDED (build in-house; revisit if realtime scale demands a hosted provider)

---

Service: Notifications
Recommended Provider: In-app notifications via database + websocket push; Email notifications via SendGrid
Alternative: External notification hubs (OneSignal) for push in the future
Why Recommended: Architecture requires in-app notifications plus email; these are best implemented first with backend+DB for in-app and with the chosen email provider for email. Push and third-party notification services can be added later.
Required?: Yes (in-app + email)
Required Environment Variables:

- NOTIFICATIONS_API_KEY (only if using external service)
- EMAIL_API_KEY (for email notifications)
  Used By: Appointment reminders, subscription alerts, system notifications
  Implementation Phase: Notifications implementation alongside appointments and subscriptions
  Account Creation Required?: NO for in-app; YES for email provider
  Decision Status: RECOMMENDED

---

Service: Telehealth / Video
Recommended Provider: Daily (Daily.co)
Alternative: LiveKit (runner-up), Twilio Programmable Video (re-evaluated; sunset decision reversed in Oct 2024), Vonage Video API.
Why Recommended: Daily provides native React hooks (@daily-co/daily-react), self-service Healthcare add-on ($500/mo with BAA), zero PII/media retention configuration, ephemeral REST JWT tokens, 10,000 free video participant minutes/month, and complete freedom to render GoodHealth glassmorphism UI.
Required?: Yes (for virtual consultations)
Required Environment Variables:

- DAILY_API_KEY
- DAILY_DOMAIN
- DAILY_WEBHOOK_SECRET
  Used By: Telehealth virtual consultation session creation, token signing, and event webhooks
  Implementation Phase: Task 19 (Telehealth Implementation)
  Account Creation Required?: YES (Project owner must register at Daily.co, enable Healthcare add-on/BAA, and obtain API key)
  Decision Status: RECOMMENDED (Decision finalized in Task 18A)

---

Service: Monitoring / Error Tracking
Recommended Provider: Sentry (for error tracking) and simple logging to cloud logs
Alternative: Datadog, New Relic
Why Recommended: Sentry is developer-friendly for both frontend and backend error tracking; it integrates with many frameworks and offers releases/issue aggregation.
Required?: Yes for production observability
Required Environment Variables:

- ERROR_TRACKING_API_KEY
- MONITORING_API_KEY (if applicable)
  Used By: Application error monitoring and performance insights
  Implementation Phase: Instrumentation during development and staging; mandatory before production
  Account Creation Required?: NO for early development (Sentry has free tiers); YES before production
  Decision Status: RECOMMENDED

---

Service: Deployment / Hosting
Recommended Provider: Frontend: Vercel; Backend: Render or AWS (Elastic Beanstalk/ECS) / Heroku for small teams; CI: GitHub Actions
Alternative: Netlify (frontend), DigitalOcean App Platform, AWS Amplify
Why Recommended: Vercel provides excellent DX for React/Next deployments and preview deployments; Render or Heroku simplify backend deployment for Node.js services. GitHub Actions provides flexible CI/CD.
Required?: Yes
Required Environment Variables:

- DEPLOYMENT_TOKEN
  Used By: Application deployment and CI/CD
  Implementation Phase: Deployment setup before staging/production rollouts
  Account Creation Required?: NO for development previews (use free tiers); YES before production
  Decision Status: NEEDS HUMAN DECISION

---

Service: Domain / DNS
Recommended Provider: Any reputable DNS registrar (Cloudflare recommended for DNS management and security)
Alternative: Route53, Google Domains
Why Recommended: Necessary for public website domain configuration, TLS, and email DNS records.
Required?: Yes for public launch
Required Environment Variables:

- DNS_PROVIDER_API_KEY
- DOMAIN_NAME
  Used By: Public website, email verification DNS
  Implementation Phase: Domain setup before public launch
  Account Creation Required?: YES (owner must own the domain)
  Decision Status: NEEDS HUMAN DECISION
