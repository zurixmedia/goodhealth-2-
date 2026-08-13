# GoodHealth Authentication Foundation

## Overview

GoodHealth uses in-house authentication built on the existing PostgreSQL + Prisma foundation. The implementation is intentionally server-only and does not build product UI.

## Authentication strategy

- Identity is stored in the `User` model.
- Role membership is stored in `UserRole`.
- Sessions are stored in `Session` with a hashed token and expiration.
- Password reset and email verification tokens are stored as one-way hashed values.
- Authentication is enforced on the server; browser code never receives password hashes or session secrets.

## Password hashing strategy

- Passwords are hashed using bcrypt with a cost factor of 12.
- Passwords are never logged, returned by API responses, or exposed to client components.
- Password verification occurs only on the server through `verifyPassword`.

## Session strategy

- Session tokens are random 32-byte values.
- The raw session token is never stored in the database.
- A SHA-256 hash of the token is stored in the `Session` table.
- Tokens are issued with a 7-day lifetime and a `HttpOnly`, `SameSite=Lax`, path-scoped cookie.
- Production cookies use `Secure` mode.
- Session invalidation via logout or expired token cleanup is supported.

## Role identity strategy

- Roles are defined by the approved architecture: `PATIENT` and `DOCTOR`.
- Authorization is intentionally kept separate from identity and will be implemented as a future authorization layer.
- Auth services return a sanitized user payload with the user’s role list but never password material.

## Authentication endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

## Security considerations

- Use `DATABASE_URL` and `AUTH_SECRET` only in server-side environment variables.
- Keep all password and session logic on the server.
- Do not use browser localStorage for auth state.
- Do not expose these values in `.env.example` or source-control secrets.
