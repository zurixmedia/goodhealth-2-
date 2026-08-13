# GoodHealth Security Context

## Purpose

Define the security requirements and guardrails for GoodHealth development.

## What am I building?

Secure access control and data protection for GoodHealth.

## Key security rules

- Enforce authentication and authorization server-side.
- Use role-aware permissions for patient and doctor branches.
- Do not rely on UI hiding for security.
- Treat patient health information as sensitive.
- Protect messages, call history, and profile data.
- Require confirmation for destructive actions like account deletion.
- Avoid secrets in frontend code.

## Primary security sources

- `docs/master-product-blueprint/13-security-and-privacy-requirements.md`
- `docs/master-product-blueprint/02-user-roles-and-permissions.md`
- `docs/master-product-blueprint/12-data-and-backend-requirements.md`
- `docs/master-product-blueprint/09-state-and-business-rule-map.md`

## Confirmed security requirements

- Authentication for patient and doctor branches.
- Role-aware backend authorization.
- Password recovery with OTP verification.
- Doctor hospital verification pending state.
- Explicit confirmation and backend enforcement for account deletion.
- Sensitive health and clinical data protection.
- Authorization scoping by user role and relationships.

## Unresolved security decisions

- Exact identity provider and token/session strategy.
- Social sign-in providers and MFA.
- OTP expiry and resend policy.
- Data retention and audit logging.
- Message and call retention / recording policy.
- Notification privacy rules.
