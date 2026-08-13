# 13 — Security and Privacy Requirements

## Purpose

This document captures the confirmed security and privacy requirements and the unresolved decisions related to GoodHealth.

## Confirmed security requirements

### Authorization and authentication

- Enforce authentication for patient and doctor branches
- Use role-aware authorization in the backend
- Treat UI hiding as insufficient for protection
- Enforce permission checks on every sensitive operation

### Password recovery

- Support Forgot Password and OTP verification
- Support Reset Password after successful verification
- Provide inline error states for invalid/expired codes

### Hospital verification

- Doctor onboarding requires hospital verification pending state
- Verification status must be enforced before allowing doctor-specific access

### Account deletion

- Delete account must require explicit confirmation
- Backend must enforce deletion/anonymization rules

### Sensitive data protection

- Patient health information is sensitive and must be protected
- Doctor views of patient data require authorization
- Profile and security settings must be handled securely

## Privacy requirements

### Personal data

- Protect user profile data
- Limit exposure of email, phone number, address, and health data
- Comply with privacy expectations for healthcare user data

### Health information

- Onboarding health questionnaire captures sensitive details
- Treat blood group, genotype, allergies, chronic conditions, and symptoms as protected data
- Visibility of health information must be limited to authorized clinical roles

### Messaging and calls

- Messaging and call communications are sensitive and require policy definition
- Do not expose message contents without explicit access control
- Call history should be protected and accessible only to the participant(s)

## Security and privacy rules

- Authorization must be enforced at the server and data layer
- Data access must be scoped by user role, owned resources, and relationships
- Sensitive clinical details should not be exposed by default
- All destructive actions require confirmation and backend validation

## Unresolved security/privacy decisions

- Exact identity provider and session/token strategy
- Social sign-in providers and MFA requirements
- OTP expiry and resend policy
- Password complexity and security policy
- Data retention and audit logging requirements
- Messaging retention, call recording, and clinical record policies
- Family-member data sharing and access rules
- Compliance requirements for payments and subscriptions
- Notification channel privacy rules
