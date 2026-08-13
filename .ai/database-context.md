# GoodHealth Database Context

## Purpose

Provide a conceptual database context without committing to exact schema or technology.

## What am I building?

A conceptual data model that supports GoodHealth domain entities while leaving exact database design unresolved.

## Key database rules

- Do not invent exact database fields without source confirmation.
- Capture confirmed domain entities and their relationships.
- Preserve role separation and sensitive data protection.
- Keep family membership and billing model intentionally conceptual.

## Primary database sources

- `docs/master-product-blueprint/08-domain-map.md`
- `docs/master-product-blueprint/12-data-and-backend-requirements.md`
- `docs/master-product-blueprint/09-state-and-business-rule-map.md`

## Confirmed entities and relationships

- User: identity, role, profile metadata.
- Patient: profile, health information, subscription/membership, appointments.
- Doctor: profile, hospital association, verification status, availability, leave.
- Hospital: provider entity used for booking and verification.
- Appointment: scheduled interaction with doctor, patient, mode, date/time, status.
- Subscription/Membership: patient plan type, family membership details, payment status.
- PaymentMethod: stored payment instruments.
- Notification: user notifications and status.
- Conversation/Message: doctor-patient messaging.
- Call: telehealth call records.
- Verification: doctor/hospital verification state.

## Inferred data concepts

- FamilyMember: linked member under a patient subscription.
- MembershipPlan: plan definitions for single and family membership.
- Payment: completed transaction records.
- Analytics/Activity: patient appointment and usage data.
- PatientRecord: clinical detail view for doctors.

## Unresolved database decisions

- Whether family members are separate authenticated users or linked profiles.
- Exact billing transaction model and renewal data.
- Database technology and schema details.
- Hospital/provider specialty and geolocation structure.
