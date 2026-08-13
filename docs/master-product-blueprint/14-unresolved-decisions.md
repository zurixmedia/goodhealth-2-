# 14 — Unresolved Decisions

## Purpose

This document records all product and technical decisions that the supplied references do not fully establish.

## Product decisions

- Full list of user roles, including whether Admin/Operations exists
- Whether one account may have both Doctor and Patient roles
- Role-switching behavior and active role management
- Exact Book Now behavior for unauthenticated users
- Whether membership is required to book appointments
- Family member account behavior, access, and booking rights
- Appointment cancellation and rescheduling rules
- Leave approval model and effect on existing appointments
- Hospital verification approval, rejection, and remediation rules
- Whether clinical messages are part of a medical record
- Prescription and medication workflow policy
- Audio/video call recording and retention policy

## Technical decisions

- Authentication provider and token/session strategy
- Social sign-in providers and MFA requirements
- OTP expiry and resend policy
- Payment provider and billing integration
- Video/telehealth provider
- Email/SMS provider
- Backend framework and database technology
- Deployment and hosting provider
- Notification infrastructure and channels
- Monitoring, analytics, and error tracking
- Exact authorization rule set for every feature
- Data retention, deletion, and audit requirements

## Design decisions

- Canonical font family
- Exact design token values and color palette
- Icon set and visual asset source
- Source of truth for design implementation
- Final patient mobile and doctor desktop UI mappings

## Workflow decisions

- Whether patient mobile uses a bottom navigation bar or drawer for authenticated use
- Exact desktop shell layout for doctor desktop
- Whether booking/rescheduling should use nested routes or modals
- Whether family membership listing corresponds to separate user accounts or subscription-linked profiles
