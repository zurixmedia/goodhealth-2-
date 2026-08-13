# Human Decisions Required

This document lists only the decisions that require action or confirmation from the project owner.

## REQUIRED NOW

Decision: Database engine and hosting approach
Recommended choice: PostgreSQL (managed) — e.g., Amazon RDS, Google Cloud SQL, or a Postgres serverless provider
Why: The technical architecture and schema design assume a relational DB; choosing Postgres will guide ORM, migrations, and transaction design.
Alternatives: MySQL, Neon, CockroachDB
What I need to do: Confirm Postgres as the production DB technology and indicate any preferred provider/budget constraints.
Account required now?: NO (development can use local DB)
Credentials required now?: NO
Implementation phase: Required before backend implementation and production deployment

Decision: Authentication approach
Recommended choice: Build authentication into the GoodHealth backend (in-house)
Why: Custom role and hospital verification flows demand fine-grained control over user lifecycle and permissions.
Alternatives: Auth0, Clerk, Firebase Auth
What I need to do: Confirm acceptance of in-house auth or request external provider evaluation.
Account required now?: NO (unless external provider chosen)
Credentials required now?: NO
Implementation phase: Required before implementing protected APIs and auth flows

Decision: Frontend and hosting approach
Recommended choice: Frontend framework: React + Next.js; Hosting: Vercel for frontend previews/production
Why: Next.js offers SSR/SSG, good DX, and aligns with responsive, SEO-friendly landing pages.
Alternatives: Remix, static React with Vite + Netlify
What I need to do: Confirm Next.js + Vercel approach or state a different preference.
Account required now?: NO (Vercel account needed before production)
Credentials required now?: NO
Implementation phase: Frontend implementation and deployment setup

## REQUIRED BEFORE IMPLEMENTATION (but not blocking architecture work)

Decision: Payment provider
Recommended choice: Stripe
Why: Supports subscriptions, saved payment methods, webhooks, and robust docs.
Alternatives: Braintree/PayPal, Adyen
What I need to do: Confirm Stripe as the payments provider (owner should approve billing rules)
Account required now?: NO (test mode available)
Credentials required now?: NO
Implementation phase: Subscription/checkout implementation

Decision: Email provider
Recommended choice: SendGrid
Why: Transactional email, good deliverability, and developer features
Alternatives: Mailgun, Amazon SES, Postmark
What I need to do: Confirm an email provider to enable account recovery and notifications
Account required now?: NO (test/sandbox available)
Credentials required now?: NO
Implementation phase: Auth and notification implementation

Decision: Telehealth/video provider
Recommended choice: Provider decision required — Twilio Programmable Video recommended if managed solution desired
Why: Video is complex; a managed provider reduces ops burden. If recordings are required, choose a provider that supports recording.
Alternatives: Vonage, Daily, Jitsi self-hosted
What I need to do: Decide whether you want a managed video provider or plan to self-host
Account required now?: NO
Credentials required now?: NO
Implementation phase: Telehealth/call implementation

## REQUIRED LATER

Decision: SMS provider (if required)
Recommended choice: Twilio
Why: Wide coverage and SDK support
Alternatives: Nexmo/Vonage
What I need to do: Only decide if SMS is required for OTP or notifications
Account required now?: NO
Credentials required now?: NO
Implementation phase: SMS/OTP implementation (optional)

Decision: Monitoring/Error Tracking provider
Recommended choice: Sentry
Why: Good developer ergonomics for error monitoring
Alternatives: Datadog, New Relic
What I need to do: Provide account details only before production rollout
Account required now?: NO
Credentials required now?: NO
Implementation phase: Instrumentation before production

## OPTIONAL

Decision: Third-party realtime messaging provider
Recommended choice: Build in-house initially
Why: Ownership and privacy for healthcare data
Alternatives: Sendbird, Stream, Pusher
What I need to do: None unless we hit scale or need hosted realtime capabilities
Account required now?: NO
Credentials required now?: NO
Implementation phase: Optional — later if needed

## NOTES

- "NO ACTION REQUIRED YET" applies to any decision above where account creation is not necessary immediately. This allows engineering to begin architecture and prototypes using local or sandbox/test credentials.
- Once you confirm the REQUIRED NOW items, the technical architecture (Task 03) can be finalized and implementation can begin.
