# GoodHealth Implementation Foundation Rules

## 1. Source-of-truth hierarchy

The GoodHealth implementation must follow this order of authority:

1. approved architecture and technical-architecture docs
2. approved UX and flow docs
3. supplied SVG references in design-references/
4. design-system specification and implemented tokens/primitives
5. existing repository conventions and code
6. limited implementation inference only when the above do not specify something

When a conflict is found, the agent must identify it and resolve it using the higher-priority source. If it remains unresolved, it must be documented as an unresolved decision and not silently replaced with a guessed product behavior.

## 2. Implementation boundaries

The system must keep these boundaries explicit:

- public pages: marketing and conversion flows
- authentication pages: sign-in, sign-up, recovery flows
- authenticated patient pages: patient-only role-specific experiences
- authenticated doctor pages: doctor-only role-specific experiences
- server-side functionality: database access, auth, authorization, server actions, cookies, environment secrets
- client-side functionality: purely presentational or browser-driven UI behavior
- reusable UI primitives: shared primitives and shell components

Client-side code must never directly access Prisma or server-only secret material. Authentication and authorization decisions must remain server-side and enforceable. Frontend route logic alone is not a security mechanism.

## 3. Routing strategy

All future screens must use the existing Next.js App Router layout and route-group conventions already present in the repo. The route naming must be based on the architecture and UX documentation rather than arbitrary names such as test, temp, or new-dashboard variants.

Every production route must have:

- documented purpose
- owning role
- authorization requirement where applicable
- corresponding UX flow
- reference mapping where applicable

The repo currently supports the route-group structure already in use:

- app/(public)
- app/(auth)
- app/api/

No new route group or placeholder route should be added unless required by documented product flow and clearly marked as temporary.

## 4. Authentication and authorization integration

Future screen implementations must use the existing GoodHealth authentication foundation already present in:

- lib/auth.ts
- lib/authorization.ts
- prisma/schema.prisma

The supported model is:

- unauthenticated state: no valid session cookie or invalid/expired session
- authenticated state: valid session from server-side auth
- patient role: user has PATIENT role
- doctor role: user has DOCTOR role
- unauthorized role: authenticated user without the required role
- expired session: session is stale or invalid and is rejected server-side
- logout state: explicit invalidation of the active session

Protected routes must be enforced server-side. Patient and doctor screens must not become accessible merely because a URL is guessed or manually entered.

## 5. Database and backend integration

Future UI work must use the approved PostgreSQL + Prisma architecture. The implementation must not add mock data in production screens when a real backend model already exists.

Requirements for any screen:

1. inspect the Prisma schema and actual data model
2. inspect the architecture and product flow
3. determine whether the data already exists
4. use the model if present
5. if the data is missing but the product clearly requires it, document the missing backend requirement
6. do not invent conflicting schema or unrelated models

The expected data flow is:

- UI state
- server state
- persisted state
- authentication state
- authorization state

These must remain distinct and intentionally separated.

## 6. Design-system usage

Future screens must use the existing GoodHealth design system:

- existing tokens
- typography rules
- spacing scale
- radii values
- shadows and borders
- shared shells
- shared primitive components

Do not recreate Button, Input, Card, Badge, Divider, or similar UI independently inside every screen. Shared product components should be extracted only when reusable value is real and supported by the architecture or reference evidence.

## 7. Typography and icon rules

Typography and icons must be handled conservatively due to the evidence constraints in the design ref docs:

- the exact original font family cannot be recovered from the SVG exports
- the repo must not claim a recovered font source
- the app must continue with the approved provisional font strategy
- the implementation should reproduce the reference through size, weight, line-height, and letter spacing rather than inventing a branded font

For icon usage:

- reuse actual reference assets when available
- otherwise use existing project assets where appropriate
- if a new icon must be created, match the visible reference geometry closely
- keep icon usage centralized and reusable
- do not replace distinctive references with arbitrary generic icons without documenting the substitution

## 8. Asset rules

The repo must inspect the actual design-references assets before creating replacements. Do not substitute stock imagery or generic illustrations when the design reference contains an identifiable asset. If an asset is unavailable:

- document it;
- determine whether it can be recreated with CSS or SVG primitives;
- otherwise mark it as needing a supplied source asset.

## 9. Responsive implementation rules

The platform has different flows for patient and doctor, desktop and mobile. The implementation must not assume that mobile is simply desktop scaled down. The different compositions visible in the references must be preserved.

This includes differences in:

- navigation
- shell treatment
- card layout
- information density
- content order
- control arrangement
- spacing and form flow
- state presentation

## 10. Component extraction rules

Component extraction must remain disciplined. The hierarchy should be:

- design tokens
- primitive components
- shared GoodHealth components
- role-specific components
- screen composition

Do not create one giant screen component or many tiny one-off components without reuse value. Extract a component only when its reuse or clarity justifies it.

## 11. State implementation rules

Future screens must handle states explicitly supported by the product specification and actual UX flow. At minimum the system should handle:

- loading
- success
- empty
- validation error
- server error
- unauthorized
- unauthenticated
- disabled
- submitting
- completed

Do not invent unsupported behavior, but do not ignore obvious product states either when the spec clearly requires them.

## 12. Form rules

Forms must use the existing GoodHealth form behavior patterns and validation approach. Client-side validation can provide immediate feedback, but server-side validation remains authoritative.

Forms must correctly handle:

- field validation
- submission
- loading
- server errors
- successful completion
- duplicate/conflicting data where applicable

User input must not be silently discarded after an error.

## 13. Data-loading rules

For each data-driven screen the implementation must identify:

- required data
- data source
- rendering strategy (server-side or client-side)
- interaction behavior
- caching approach if applicable
- fallback if data is unavailable

Avoid unnecessary client-side fetching when server rendering or server-side access is more appropriate. Never expose secrets or server-only data to the browser.

## 14. Visual fidelity and regression

The target is high visual fidelity to the provided SVGs. The implementation is not complete merely because it renders a working screen. It must align with the design reference on:

- viewport dimensions
- composition
- spacing
- positions
- typography hierarchy
- radii and borders
- shadows
- colors
- shell structure
- navigation placement
- content density

Each screen must go through the visual validation process and be corrected until it matches the approved design evidence.

## 15. Human decision escalation

The agent must stop and report when it encounters a decision that cannot safely be inferred, including:

- missing required product behavior
- missing backend data model
- ambiguous role permission
- missing required asset
- contradictory UX docs
- external provider requirement not configured
- destructive database change
- security-sensitive behavior without specification

When blocked, the agent must report what is missing, why it matters, what the references say, the recommended options, and the owner decision required.

## 16. External service and credential rule

Any future implementation requiring third-party secrets or provider configuration must stop before fabricating credentials. The owner must supply or configure the required external provider details, and secrets must not be stored in source code. Use `.env.local` for development and the proper deployment secret store for production.

## 17. Future task execution protocol

Every future GoodHealth screen task must follow this sequence:

- DISCOVER: inspect reference, docs, design-system, existing components, backend requirements
- PLAN: identify route, shell, components, data, auth, authorization, responsive behavior, states, assets
- IMPLEMENT: complete only the supported work
- INTEGRATE: connect auth, authorization, backend, validation, navigation
- VISUAL VALIDATION: compare against the exact SVG reference
- FUNCTIONAL VALIDATION: check navigation, forms, auth, authorization, data loading, state handling
- REPOSITORY VALIDATION: run typecheck, tests, lint, build

## 18. Current project status

Task 09 is foundational and not a final product implementation. It establishes the rules, references, and validation protocol to keep future screen tasks architecture-driven, reference-driven, and evidence-based.
