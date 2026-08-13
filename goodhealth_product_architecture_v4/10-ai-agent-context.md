# 10 — AI Coding Agent Context

## Purpose

These instructions are intended to be used as the stable context for Copilot/Coding agents.

The agent must behave as a product engineer working inside an existing healthcare platform — not as a screenshot-to-code generator.

## Core rules

### Rule 1 — Read architecture before coding

Before implementing a feature, inspect:
- product overview
- user roles
- feature map
- user flows
- screen inventory
- design system
- technical architecture
- states/business rules

### Rule 2 — Never invent missing product behavior

If the design/reference does not establish a behavior:
- identify the gap
- propose an option
- ask for confirmation when it affects product behavior

Do not silently invent a workflow.

### Rule 3 — Reuse components

Before creating a new component:
1. Search existing shared components.
2. Reuse if possible.
3. Extend an existing component if the difference is semantic.
4. Create a new component only when the behavior is genuinely new.

### Rule 4 — Separate role from UI

Do not duplicate the entire application for each role.

Share:
- UI primitives
- design tokens
- domain types
- API clients
- validation utilities
- common patterns

Separate:
- permissions
- workflows
- role navigation
- role-specific screens

### Rule 5 — Design references are specifications

When an SVG/design reference is supplied:
- inspect its hierarchy
- reproduce the intended layout
- preserve terminology
- preserve visual relationships
- identify all visible states
- do not replace the design with a generic template

### Rule 6 — Build states, not just happy paths

For every data-driven screen consider:
- loading
- success
- empty
- error
- permission denied
- offline/retry where relevant

### Rule 7 — Healthcare data is sensitive

Never expose patient/clinical data without an explicit authorization path.

### Rule 8 — Do not hard-code fake data into production architecture

Mock data is acceptable during UI development, but it must be isolated and replaceable.

### Rule 9 — Keep business logic outside presentation

A button should trigger a domain action/service; it should not contain the entire business rule.

### Rule 10 — Preserve UX continuity

Before implementing navigation, verify:
- previous screen
- next screen
- back behavior
- modal vs page behavior
- success destination
- failure recovery

## Task protocol

When given a screen request:

```text
1. Identify role.
2. Identify platform.
3. Identify feature.
4. Find screen ID.
5. Read its flow.
6. Read its states.
7. Find reusable components.
8. Implement UI.
9. Implement data/state handling.
10. Test all defined states.
11. Check responsive behavior.
12. Report any unresolved assumptions.
```

## Output discipline

When an implementation requires a missing product decision, say:

```text
BLOCKER / DECISION NEEDED:
[what is missing]

WHY IT MATTERS:
[impact]

OPTIONS:
A. ...
B. ...

CURRENT RECOMMENDATION:
...
```

Do not make the decision silently.

## Patient desktop rules

When implementing Patient Desktop:

1. Preserve the persistent sidebar information architecture.
2. Treat Dashboard, Appointments, Subscriptions, Analytics, and Profile as top-level patient destinations.
3. Treat booking as a multi-step workflow rather than one monolithic form.
4. Model visual variants as states where appropriate instead of creating duplicate routes.
5. Do not hard-code appointment availability; it must come from the domain/API.
6. Re-check appointment availability at booking confirmation.
7. Treat subscription status as backend-owned state.
8. Treat family membership as a domain model, not merely a list rendered on a page.
9. Treat the health-information questionnaire as sensitive health data.
10. Reuse booking, subscription, profile, and appointment domain logic across patient mobile and desktop.

## Final POV rule

The supplied design set now has four confirmed presentation branches: Doctor Mobile, Doctor Desktop, Patient Mobile, Patient Desktop. Every AI implementation task must identify role, platform, domain, screen/state, and reference source before coding. Reuse domain logic across mobile/desktop; do not duplicate business rules because layouts differ.

If a Patient Mobile screen and Patient Desktop screen represent the same workflow, implement one patient domain workflow with two presentations. Do the same for Doctor.
