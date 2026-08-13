# API Architecture

## Summary

Use versioned REST APIs as the primary contract between frontend and backend. OpenAPI (Swagger) specification required for each API surface.

## Versioning

- Base: `/api/v1/...`
- Use minor/major versioning for breaking changes

## Endpoint patterns

- Resource-based routes: `/api/v1/users`, `/api/v1/appointments`, `/api/v1/messages`
- Actions: use sub-resources or action endpoints when necessary: `/api/v1/appointments/:id/cancel`

## Request/response conventions

- JSON-only API
- Use standard envelope for errors:
  {
  "error": {
  "code": "string",
  "message": "string",
  "details": {}
  }
  }
- Use RFC-7807 Problem Details for structured errors where appropriate

## Authentication

- Use cookie-based sessions or Authorization header with bearer tokens if chosen

## Pagination

- Cursor-based pagination for messages and large lists
- Include `next_cursor` and `has_more` fields

## Rate limiting

- Global and per-user rate limits documented in API gateway

## Schema and contract

- Generate OpenAPI from code annotations or a shared schema definition
- Provide typed client generation for frontend (TypeScript) to ensure contract alignment

## Webhooks

- Secure webhooks with signatures and verify on receipt
- Provide webhook retry and idempotency handling

## API documentation

- Publish OpenAPI JSON on `/api/docs` in staging; restrict production docs behind admin access

## Next steps for implementers

- Create OpenAPI skeleton for `auth`, `users`, `appointments`, `messages`, and `billing` before implementation
