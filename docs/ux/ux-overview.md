# GoodHealth UX Overview

## Scope

This document defines the accepted UX specification for GoodHealth as it is currently supported by the product architecture, technical architecture, implementation, and design references. It is specification-only and intentionally excludes final UI implementation.

## Source-of-truth order

1. GoodHealth product architecture
2. GoodHealth system and technical architecture
3. Supplied SVG design references
4. Authentication and authorization implementation
5. Prisma schema and domain model
6. Design-system documentation from TASK 06

## Supported roles

- Public
- Patient
- Doctor

No additional roles are in the approved architecture.

## Supported product surfaces

- Public marketing and conversion flows
- Patient application flows
- Doctor application flows
- Shared authentication and authorization boundaries

## Shared UX principles

- Public and authenticated journeys are separated by auth boundaries.
- Patient and doctor experiences share the same backend and domain services but have different role-aware routes and permissions.
- Mobile and desktop composition changes, but the feature semantics stay consistent.
- Design fidelity must follow the approved SVG references.
- Security is enforced by server-side auth and authorization, not by frontend-only checks.

## Missing or unresolved UX areas

- Canonical production font family
- Final payment/provider selection
- Final telehealth provider integration
- Final notification channel selection
- Final display and behavior of some empty or failure states not represented in the references

These remain documented as unresolved rather than assumed.
