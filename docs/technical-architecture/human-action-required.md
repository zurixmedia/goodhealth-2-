# Human Action Required

This document summarizes the outstanding owner-level architecture decisions needed before GoodHealth implementation can proceed safely.

## Confirmed / locked decisions

- Database: PostgreSQL
- Frontend: Next.js
- Frontend hosting: Vercel
- Authentication: GoodHealth-owned / in-house

These decisions are final and must not be reopened unless repository evidence reveals a technical incompatibility.

## Actions required now

- Confirm the telehealth/video provider.
  - Recommended path: managed provider such as Twilio Programmable Video.
  - Alternative: Jitsi self-hosted if the team prefers open-source control.
  - See: `docs/technical-decisions/human-decisions-required.md`

- Confirm backend hosting and deployment provider.
  - Recommended options: Render, AWS ECS/Fargate, or a similar platform with Node.js support.
  - The frontend is locked to Vercel, but backend hosting remains to be selected.
  - See: `docs/technical-decisions/human-decisions-required.md`

- Confirm public domain and DNS provider.
  - Recommended: Cloudflare or another reputable registrar with DNS management.
  - This is required before public launch and for TLS/email records.
  - See: `docs/technical-decisions/human-decisions-required.md`

## Recommended confirmations before implementation

- Confirm Stripe as the payments provider.
- Confirm SendGrid as the email provider.
- Confirm whether SMS is required for OTP or notifications.
- Confirm whether messaging should remain in-house or use a hosted realtime provider only if needed later.

## Reference

- Product architecture: `goodhealth_product_architecture_v4/`
- Design guidance: `docs/design/`
- Infrastructure strategy: `docs/infrastructure/`
- Technical decisions: `docs/technical-decisions/`

## Notes

- `docs/technical-decisions/human-decisions-required.md` is the authoritative source for the full list of human decisions.
- This file is a handoff checklist for the product owner and implementation team.
