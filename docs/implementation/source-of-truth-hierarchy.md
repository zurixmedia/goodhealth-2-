# GoodHealth Source-of-Truth Hierarchy

This document defines the authoritative implementation order for all future GoodHealth screen work.

## Priority order

1. Approved GoodHealth product architecture and technical architecture documents
   - docs/master-product-blueprint/\*
   - docs/technical-architecture/\*
   - docs/authorization/\*
   - docs/authentication/\*

2. Approved UX specifications and screen-flow documentation
   - docs/ux/\*
   - goodhealth_product_architecture_v4/\*

3. SVG design references under design-references/
   - landing desktop and mobile references
   - patient desktop and mobile references
   - doctor desktop and mobile references

4. Approved design-system specification and implemented design tokens/primitives
   - docs/design/design-system-specification.md
   - lib/design-system/tokens.ts
   - components/ui/\*
   - components/layout/\*

5. Existing application code and established architectural conventions
   - app/
   - lib/
   - prisma/
   - any current Next.js route-group structure and server/client boundaries

6. Reasonable implementation inference only when the above sources do not specify something

## Conflict-handling rule

When two sources appear to conflict:

1. identify the conflict;
2. resolve it using the higher-priority source;
3. if the conflict remains unresolved, document it as an unresolved implementation decision;
4. do not silently invent new UX behavior, routes, or states.

## Evidence-driven implementation rule

The product and design implementation must be constrained by evidence. The approved docs and SVGs are the basis for route names, role ownership, platform composition, states, and reusable components. Personal assumptions, generic SaaS patterns, and healthcare conventions do not override the reference set.

## Current confirmed foundation

The repo confirms the following architecture decisions:

- Frontend: Next.js App Router
- Authentication: in-house session-based auth using Prisma and PostgreSQL
- Authorization: server-side role checks by role boundary
- Design system: provisional token-based system with observed GoodHealth palette and layout primitives
- Supported roles: public, patient, doctor
- Reference set: six SVGs mapped to public, patient, and doctor flow groups

## Unresolved implementation decisions

The repo explicitly preserves these unresolved decisions without inventing a replacement:

- canonical production font family for GoodHealth
- canonical icon library or icon system source
- any final exact route naming for every multi-frame SVG export
- screen-level route definitions not explicitly documented in the architecture and reference set

These items remain documented as pending owner decisions rather than being silently replaced with guessed implementations.
