# GoodHealth — Product Architecture Blueprint

## Purpose

This folder is the product-architecture source of truth to use **before serious implementation**.

It is based on:
1. `Desktop Landing Page.svg` — public-facing website / product positioning.
2. `Doctor's POV Mobile (1).svg` — the supplied doctor mobile experience.
3. User-provided product context: the platform has multiple branches/views, including doctor and patient experiences, with web/desktop and mobile variants, authentication, sign-up, onboarding, and other product areas.

## Important source rule

Where the supplied references do not define a behavior, screen, role, or business rule, this blueprint marks it as **TBD / requires product decision** rather than inventing an answer.

## Recommended implementation order

1. Product/domain foundation
2. Information architecture
3. Authentication and authorization
4. Shared design system
5. Doctor mobile vertical slice
6. Patient vertical slice
7. Desktop variants
8. Admin/operations if required
9. Secondary workflows
10. State/error/accessibility testing

## Documents

- `01-product-overview.md` — what the product is and its boundaries.
- `02-user-roles-and-permissions.md` — roles and authorization model.
- `03-feature-map.md` — product capability map.
- `04-information-architecture.md` — navigation and screen hierarchy.
- `05-user-flows.md` — end-to-end journeys.
- `06-screen-inventory.md` — screen registry and design-reference mapping.
- `07-design-system.md` — visual/component rules inferred from the references.
- `08-technical-architecture.md` — recommended application architecture.
- `09-states-and-business-rules.md` — states, transitions, and rules that must be explicit.
- `10-ai-agent-context.md` — instructions/context structure for Copilot/AI coding agents.
- `11-open-questions.md` — decisions that the supplied references do not establish.

## Definition of done for a feature

A feature is not considered complete merely because its primary screen looks correct.

It should have:
- entry point
- happy path
- loading state
- empty state where applicable
- validation
- error state
- success state
- permission handling
- responsive behavior where applicable
- navigation back/forward behavior
- data/API contract
- accessibility considerations
- design-reference fidelity

## Version 3 update — Patient Desktop POV

A third design source has now been incorporated:

- `Patient's POV Desktop.svg`

This source establishes a substantial authenticated patient desktop experience and expands the product architecture beyond the doctor branch.

Patient desktop is not merely a doctor-dashboard clone. It has its own:
- authentication/onboarding
- subscription lifecycle
- appointment booking
- appointment management
- activity/analytics
- profile/account management
- payment-method management
- family membership management

## Version 4 update — Patient Mobile POV

The final major POV reference supplied is `Patient's POV Mobile (1).svg`. The architecture now covers the supplied public/landing, Doctor Mobile, Doctor Desktop, Patient Mobile, Patient Desktop, authentication, and onboarding references. Remaining unknowns are product/engineering decisions, not missing major POV references.
