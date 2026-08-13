# GoodHealth Frontend Context

## Purpose

Guide frontend development with the GoodHealth architecture and UX context.

## What am I building?

A responsive frontend for GoodHealth with public, auth, patient, and doctor branches using shared components and domain logic.

## Key frontend rules

- Inspect architecture before coding.
- Reuse existing components and domain logic.
- Avoid inventing business requirements or APIs.
- Handle loading, error, empty, and success states.
- Preserve responsive behavior across mobile and desktop.
- Do not hard-code production data.
- Keep business logic out of presentation components.

## Primary frontend sources

- `docs/master-product-blueprint/05-navigation-architecture.md`
- `docs/master-product-blueprint/06-screen-and-route-map.md`
- `docs/master-product-blueprint/09-state-and-business-rule-map.md`
- `docs/master-product-blueprint/11-design-system-architecture.md`
- `docs/master-product-blueprint/15-implementation-dependency-map.md`

## Frontend architecture expectations

- Use route-level pages/screens and feature modules.
- Keep shared UI components and design tokens in common directories.
- Separate server state from local UI state.
- Use form validation for auth and data entry.
- Implement role-aware navigation and protected routes.
- Use semantic routes for product concepts.

## Confirmed UI patterns

- Public header and footer for landing pages.
- Auth pages separate from authenticated app shells.
- Patient desktop shell with sidebar.
- Mobile full-screen workflows and bottom navigation.
- Desktop modal/dialog usage for edits and rescheduling.

## Unresolved frontend decisions

- Exact doctor desktop screens and layout.
- Patient mobile authenticated navigation pattern (tabs vs bottom nav).
- Whether some workflows use nested routes or modals.
