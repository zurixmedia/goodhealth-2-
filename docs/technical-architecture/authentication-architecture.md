# Authentication Architecture

## Locked decision

Authentication approach is LOCKED: GoodHealth-owned / in-house.

## Goals

- Secure credential storage and verification
- Support role lifecycle (doctor verification, family memberships)
- Support password reset, email verification, and optional 2FA
- Use httpOnly cookies for session tokens or short-lived JWTs with refresh tokens

## Core components

- `AuthController` endpoints: `POST /auth/login`, `POST /auth/logout`, `POST /auth/register`, `POST /auth/refresh`, `POST /auth/forgot`, `POST /auth/reset`, `GET /auth/me`
- `AuthService`: password hashing (bcrypt/argon2), token generation, email verification
- `SessionStore`: httpOnly cookie management or refresh-token storage in DB
- `EmailService` integration for verification and password reset (SendGrid recommended)

## Password handling

- Use Argon2 or bcrypt with sufficient cost parameters
- Store only salted password hashes

## Tokens and sessions

- Use httpOnly, Secure cookies scoped to application domain for session tokens
- Alternatively, use short-lived JWTs with server-side refresh token rotation stored in DB
- Include `session_id` or `jti` for token revocation

## Account verification and onboarding

- On register: create user with `status=verification_pending`, send email verification link with expiring token
- Doctor accounts: include additional verification steps (hospital verification workflow, document upload)

## MFA and 2FA

- Provide optional TOTP-based 2FA for sensitive accounts; store 2FA secret server-side encrypted

## Rate limiting and protections

- Apply rate limiting on auth endpoints
- Block repeated failed attempts and consider temporary lockouts

## Recovery and security

- Password reset via email link with one-time token
- Invalidate sessions upon password reset

## Compliance

- Avoid storing PHI in auth tokens
- Log auth events for auditing without leaking secrets

## Next steps for implementers

- Implement `AuthService` API contract and OpenAPI schema
- Create a secure cookie/session strategy and document token rotation policy
