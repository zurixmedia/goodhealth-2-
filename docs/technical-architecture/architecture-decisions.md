# Architecture Decisions

This file records the decisive architecture choices and pending decisions that implementers must observe.

## Locked decisions (do not change)

- Database: PostgreSQL
- Frontend: Next.js
- Frontend hosting: Vercel
- Authentication approach: In-house GoodHealth-owned auth

## Recommended choices (engineering may adopt unless owner overrides)

- Backend framework: NestJS (TypeScript)
- ORM: Prisma
- Object storage: AWS S3
- Email provider: SendGrid
- Payments: Stripe
- Error tracking: Sentry

## Pending human decisions (see docs/technical-decisions/human-decisions-required.md)

- Telehealth/video provider (Twilio, Vonage, Jitsi)
- Backend hosting provider and production deployment plan (Render, AWS, etc.)
- Domain/DNS registration and ownership

## Decision rationale

- Use Postgres for relational domain integrity
- Next.js + Vercel for best-in-class frontend DX and previews
- In-house auth for control over role and verification flows critical to healthcare product

## Change control

- Any change to a LOCKED decision must be proposed in `docs/technical-decisions/` and approved by the project owner

## Next steps

- Owner to confirm pending choices; engineering to proceed to Task 03.1 (detailed RFCs and ERD) once confirmed
