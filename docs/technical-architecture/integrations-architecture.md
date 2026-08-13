# Integrations Architecture

## Summary

Document integration patterns and adapters for external services. Where the provider is not finalized (telehealth, deployment), the integration should be designed as an adapter with a clear interface.

## Adapter pattern

- Create a thin integration layer that implements a clear interface so providers can be swapped with minimal domain changes.
- Example adapter interface: `VideoProviderAdapter { createSession(...), joinToken(...), endSession(...), webhookHandler(...) }`

## Third-party services

- Payments: Stripe adapter (idempotent webhook handling, secure signature verification)
- Email: SendGrid adapter (templates, bounce handling)
- Storage: S3 adapter for signed uploads and secure downloads
- Telehealth: pluggable adapter supporting Twilio, Vonage, or Jitsi
- Monitoring: Sentry integration with release tagging

## Webhooks

- All webhook endpoints are secured using provider signatures and idempotency keys
- Implement a webhook consumer that verifies and normalizes events into domain events

## Secrets and credentials

- Store provider credentials in server-only secrets; rotate periodically

## Testing integrations

- Use provider sandbox/test keys in staging
- Implement contract tests for adapters to verify behavior against provider mocks

## Next steps

- Finalize telehealth provider choice; implement the adapter and a local mock for development
- Provide a secure, documented set of webhook endpoints for each integration
