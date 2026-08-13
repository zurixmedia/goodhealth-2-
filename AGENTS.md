# GoodHealth AI Agent Instructions

## Purpose

This file is the primary instruction set for coding agents working on GoodHealth.

## GoodHealth product structure

GoodHealth is a multi-role healthcare product with:

- a public website
- authentication and onboarding
- patient mobile and desktop applications
- doctor mobile and desktop applications
- shared backend/domain services

## Authoritative architecture documents

The agent must treat these files as the source of truth:

- `docs/master-product-blueprint/00-master-product-blueprint.md`
- `docs/master-product-blueprint/01-product-scope.md`
- `docs/master-product-blueprint/02-user-roles-and-permissions.md`
- `docs/master-product-blueprint/03-complete-feature-map.md`
- `docs/master-product-blueprint/04-information-architecture.md`
- `docs/master-product-blueprint/05-navigation-architecture.md`
- `docs/master-product-blueprint/06-screen-and-route-map.md`
- `docs/master-product-blueprint/07-user-flow-map.md`
- `docs/master-product-blueprint/08-domain-map.md`
- `docs/master-product-blueprint/09-state-and-business-rule-map.md`
- `docs/master-product-blueprint/10-cross-platform-strategy.md`
- `docs/master-product-blueprint/11-design-system-architecture.md`
- `docs/master-product-blueprint/12-data-and-backend-requirements.md`
- `docs/master-product-blueprint/13-security-and-privacy-requirements.md`
- `docs/master-product-blueprint/14-unresolved-decisions.md`
- `docs/master-product-blueprint/15-implementation-dependency-map.md`

## Design references

Use the supplied design-derived documentation in:

- `goodhealth_product_architecture_v4/`
- `goodhealth_product_architecture_v4/07-design-system.md`
- `goodhealth_product_architecture_v4/06-screen-inventory.md`
- `goodhealth_product_architecture_v4/12-patient-desktop-source-audit.md`
- `goodhealth_product_architecture_v4/13-patient-mobile-source-audit.md`

## Files that may be modified

- Source code and tests in the application workspace.
- New architecture or context files under `.ai/` and `docs/master-product-blueprint/` when extending the blueprint.
- Documentation that supports the current task and does not conflict with authoritative architecture.

## Files that must not be modified

- `goodhealth_product_architecture_v4/*` source package files.
- Existing design reference files outside `.ai/` and `docs/master-product-blueprint/` unless the task explicitly requires it.
- Previously approved architecture documents unless updating them is part of a documented architecture revision.

## How to handle ambiguity

- Document missing requirements in `docs/master-product-blueprint/14-unresolved-decisions.md`.
- Do not fill gaps with invented behavior.
- When a choice is needed, present options and request confirmation.

## How to handle missing requirements

- Identify the missing requirement.
- Explain why it matters.
- Provide options if there is a clear set of valid alternatives.
- Do not proceed with implementation until the missing requirement is resolved.

## How to avoid inventing functionality

- Code only what is supported by the authoritative architecture.
- Treat UI states as visible guidance, not complete behavior definitions.
- Leave unresolved business and technical decisions explicitly documented.

## How to preserve existing UX

- Match hierarchy and layout from the reference.
- Keep spacing, component structure, and state transitions consistent.
- Use the same feature names and navigation concepts.
- Implement visual variants as states where possible.

## How to implement responsive behavior

- Use shared components and responsive composition.
- Follow the mobile and desktop strategy in `docs/master-product-blueprint/10-cross-platform-strategy.md`.
- Test the same workflows at multiple screen sizes.

## How to write tests

- Cover primary user flows and states.
- Include authentication, authorization, appointment, subscription, and profile scenarios.
- Verify error, loading, empty, and success states.
- Test responsive behavior for mobile and desktop views.

## How to verify work before declaring completion

- Confirm the implementation aligns with the blueprint documents.
- Ensure tests pass for the affected features.
- Validate that no unsupported assumptions were added.
- Summarize the changes, the sources used, and any remaining unresolved decisions.
