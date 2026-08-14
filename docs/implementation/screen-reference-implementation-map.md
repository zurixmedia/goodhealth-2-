# Screen Reference Implementation Map

## Purpose

This document maps the approved GoodHealth product areas to the available architecture and SVG evidence. It is intentionally conservative: it does not invent screens, routes, or product behavior beyond what the approved docs and references support.

## Source-of-truth compliance

This map follows the approved source order:

1. architecture and technical architecture docs
2. UX and flow docs
3. SVG design references
4. design-system specification and primitives
5. application conventions
6. inference only when the above do not specify something

## Reference inventory

Total SVG references discovered: 6

- design-references/landing/Desktop Landing Page.svg
- design-references/landing/Mobile Landing Page.svg
- design-references/patient/desktop/Patient's POV Desktop.svg
- design-references/patient/mobile/Patient's POV Mobile.svg
- design-references/doctor/desktop/Doctor's POV Desktop.svg
- design-references/doctor/mobile/Doctor's POV Mobile (1).svg

## Implementation mapping

| Screen identifier | User role | Platform | Route / group         | Corresponding SVG reference                                                                         | UX spec source                                                                              | Primary shell | Reusable components required                                                 | Data required                                               | Authentication requirement         | Authorization requirement | Implementation status | Validation status |
| ----------------- | --------- | -------- | --------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------- | ------------------------- | --------------------- | ----------------- |
| PUB-01            | Public    | Desktop  | /                     | design-references/landing/Desktop Landing Page.svg                                                  | docs/master-product-blueprint/06-screen-and-route-map.md; docs/design/reference-manifest.md | PublicShell   | Public header, CTA buttons, pricing cards, feature blocks                    | public marketing content                                    | none                               | none                      | NOT STARTED           | NOT VALIDATED     |
| PUB-02            | Public    | Mobile   | /                     | design-references/landing/Mobile Landing Page.svg                                                   | docs/master-product-blueprint/06-screen-and-route-map.md; docs/design/reference-manifest.md | PublicShell   | responsive marketing sections, stacked CTA actions                           | public marketing content                                    | none                               | none                      | NOT STARTED           | NOT VALIDATED     |
| AUTH-01           | Public    | Web      | /auth/sign-in         | Existing app route; no dedicated SVG for this exact screen                                          | docs/master-product-blueprint/06-screen-and-route-map.md                                    | AuthShell     | Input, Button, form layout                                                   | email, password                                             | required                           | none                      | NOT STARTED           | NOT VALIDATED     |
| AUTH-02           | Public    | Web      | /auth/sign-up         | Existing app route; no dedicated SVG for this exact screen                                          | docs/master-product-blueprint/06-screen-and-route-map.md                                    | AuthShell     | Input, Button, role selection or account form                                | full name, email, password, role                            | required for account creation flow | none                      | NOT STARTED           | NOT VALIDATED     |
| AUTH-03           | Public    | Web      | /auth/forgot-password | No exact SVG reference identified; reference exists only as a workflow within mobile auth sequences | docs/master-product-blueprint/06-screen-and-route-map.md                                    | AuthShell     | Input, Button, status messaging                                              | email or user identifier                                    | none before request submission     | none                      | BLOCKED               | NOT VALIDATED     |
| AUTH-04           | Public    | Web      | /auth/verify          | No exact SVG reference identified; reference exists as multi-screen auth flow evidence              | docs/master-product-blueprint/06-screen-and-route-map.md                                    | AuthShell     | verification code inputs, resend state                                       | verification code                                           | required for submission            | none                      | BLOCKED               | NOT VALIDATED     |
| AUTH-05           | Public    | Web      | /auth/reset-password  | No exact SVG reference identified; reference exists as multi-screen auth flow evidence              | docs/master-product-blueprint/06-screen-and-route-map.md                                    | AuthShell     | password field set, success state                                            | new password                                                | required for submission            | none                      | BLOCKED               | NOT VALIDATED     |
| PAT-D-01          | Patient   | Desktop  | /patient              | design-references/patient/desktop/Patient's POV Desktop.svg                                         | goodhealth_product_architecture_v4/06-screen-inventory.md                                   | PatientShell  | sidebar, dashboard cards, appointment list, status badges                    | patient summary, appointments, clinics, billing state       | required                           | patient role required     | NOT STARTED           | NOT VALIDATED     |
| PAT-M-01          | Patient   | Mobile   | /patient              | design-references/patient/mobile/Patient's POV Mobile.svg                                           | goodhealth_product_architecture_v4/06-screen-inventory.md                                   | PatientShell  | stacked card layouts, form sections, bottom nav if specified by product flow | patient onboarding, booking, subscriptions                  | required                           | patient role required     | NOT STARTED           | NOT VALIDATED     |
| DOC-D-01          | Doctor    | Desktop  | /doctor               | design-references/doctor/desktop/Doctor's POV Desktop.svg                                           | goodhealth_product_architecture_v4/06-screen-inventory.md                                   | DoctorShell   | side navigation, workflow cards, table/list rows, patient context panels     | appointments, calendar, patient details, verification state | required                           | doctor role required      | NOT STARTED           | NOT VALIDATED     |
| DOC-M-01          | Doctor    | Mobile   | /doctor               | design-references/doctor/mobile/Doctor's POV Mobile (1).svg                                         | goodhealth_product_architecture_v4/06-screen-inventory.md                                   | DoctorShell   | compact cards, appointment summary panels, call and messaging states         | appointments, patient details, communication state          | required                           | doctor role required      | NOT STARTED           | NOT VALIDATED     |

## Screen classes and mapping notes

### Public

- landing pages and marketing shells are directly evidenced by the landing SVGs
- the current codebase includes placeholder routes for `/pricing` and `/help`, but these are not final product screens and are not treated as reference-approved product implementation

### Authentication

- existing repo auth routes are present as placeholder shells, but they are not validated against the SVG auth flow references
- several auth screens are named in the architecture docs but no exact route-by-route SVG is present; they remain marked as `BLOCKED` until the product owner supplies the missing reference or UX specification

### Patient

- the patient desktop and mobile SVGs represent multi-screen workflow sets rather than a single exact route
- route-level screen names should remain route-group or workflow names until the architecture specifies exact routes

### Doctor

- the doctor SVGs similarly represent workflow stacks rather than a single exact route
- the implementation must respect role-specific shell separation and role-specific desktop/mobile composition

## Explicit unresolved mappings

The following are deliberately marked as unresolved rather than invented:

- exact route-level mapping for every patient desktop screen block
- exact route-level mapping for every patient mobile screen block
- exact route-level mapping for every doctor desktop screen block
- exact route-level mapping for every doctor mobile screen block
- auth screen variants that are described in architecture docs but not matched by a dedicated visual ref

## Rule for future task execution

Future screen tasks must not begin by inventing a missing screen. They must begin by selecting the correct documented route/group, matching the SVG evidence, confirming the required shell, and verifying the auth and authorization boundaries before any implementation occurs.
