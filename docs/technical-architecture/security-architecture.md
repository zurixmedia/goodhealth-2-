# Security Architecture

## Overview

GoodHealth handles sensitive health-related data; security and privacy are first-class requirements.

## Data classification

- Public: marketing content, landing pages
- Internal: system metrics, non-sensitive logs
- Sensitive / PHI: user medical data, appointment details where health info is present

## Transport and storage

- TLS for all network traffic
- Server-side secrets stored in secret manager
- Encrypt data at rest where supported (DB-level encryption)

## Access controls

- Principle of least privilege for services and accounts
- Role-based access and attribute checks enforced in API

## Audit logging

- Record access to PHI and admin actions with actor, timestamp, and reason
- Retain logs according to policy and regulatory needs

## Data retention and deletion

- Implement data retention policy for PHI and user-deletions
- Implement secure delete workflows for production data

## Compliance considerations

- Design to facilitate HIPAA compliance where necessary: business associate agreements, BAAs with providers (Stripe/SendGrid may require separate agreements)
- Minimize third-party access to PHI; prefer backend-mediated integrations

## Secrets handling and rotation

- Short-lived credentials where possible
- Rotate keys on suspicion of compromise

## Threat model highlights

- Protect against XSS and CSRF (use httpOnly cookies and CSRF tokens)
- SQL injection mitigations via ORM and parameterized queries
- Ensure proper CORS policy for API endpoints

## Incident response

- Define playbook for incidents; notify stakeholders and rotate keys where required

## Next steps

- Produce a compliance checklist for the chosen providers and environments
- Map PHI data flows for proof-of-concept audits
