# Design Reference Analysis

## Purpose

This document captures the verified evidence from the supplied GoodHealth SVG references and translates it into implementation-safe guidance for later UI work. It intentionally does not invent screens, tokens, or behavior that are not supported by the references.

## Scope and source set

The verified reference set consists of five SVGs in the canonical design reference folder:

- Public: `design-references/landing/Desktop Landing Page.svg`
- Public: `design-references/landing/Mobile Landing Page.svg`
- Patient: `design-references/patient/desktop/Patient's POV Desktop.svg`
- Patient: `design-references/patient/mobile/Patient's POV Mobile.svg`
- Doctor: `design-references/doctor/desktop/Doctor's POV Desktop.svg`
- Doctor: `design-references/doctor/mobile/Doctor's POV Mobile (1).svg`

The reference inventory confirms the role split and platform split described in the product architecture:

| Role    | Platform      | Evidence                                                          | Primary patterns                                      |
| ------- | ------------- | ----------------------------------------------------------------- | ----------------------------------------------------- |
| Public  | Web / landing | landing marketing screen set                                      | hero, pricing, FAQ, CTA, footer                       |
| Patient | Mobile        | onboarding, booking, payment, subscription, profile               | full-screen flows, cards, forms                       |
| Patient | Desktop       | dashboard, appointments, analytics, subscription, profile         | sidebar, tables, cards, summary widgets               |
| Doctor  | Mobile        | appointment dashboard, patient details, calls, messaging, profile | compact dashboard, status pills, communication states |
| Doctor  | Desktop       | role-specific desktop shell and workflow structure                | shell navigation, workflow clusters                   |

## Verified design evidence

### 1. Public landing

The public landing references show a marketing-first layout with:

- a top navigation shell
- a strong CTA region
- a clean, light background surface
- service/coverage sections and pricing information
- FAQ and conversion-oriented actions
- a blue primary action treatment consistent with the product identity

Confirmed visual cues from the SVG structure:

- surface / canvas backgrounds are light neutral or pale lavender-toned
- blue main buttons exist as primary actions
- the layout is information-dense but still airy and promotional rather than app-like

### 2. Patient mobile

The patient mobile reference is the clearest evidence for the patient app visual language. It contains repeated patterns for:

- welcome / role selection
- onboarding and plan selection
- family membership setup
- payment and checkout states
- health questionnaire screens
- dashboard / appointment cards
- subscription management
- profile settings and completion states

Confirmed visual cues:

- pale background surfaces dominate the mobile screens
- primary blue action buttons are heavily used for next / continue / confirm actions
- white or near-white cards sit on soft background fields
- statuses and metadata are shown via rounded badges and compact labels
- multi-step flows are organized as stacked screens instead of a single dense dashboard

### 3. Patient desktop

The patient desktop reference shows a more analytic, dashboard-style interface:

- persistent sidebar navigation
- topbar controls and account/profile area
- content cards for appointment counts and metrics
- appointment table / list rows with actions
- booking workflow with hospital / doctor / calendar selection patterns
- subscription and payment/account management sections
- profile completion and success states

Confirmed visual cues:

- side navigation is a core pattern on desktop
- higher information density is intentional
- analytics and management actions sit beside more compact summary cards
- navigation emphasis is stronger than in the mobile pattern

### 4. Doctor mobile

The doctor mobile reference shows a high-density clinical workspace with:

- appointment summaries and patient data
- calendar / availability views
- communication states such as messaging and call history
- leave / availability management concepts
- profile / verification states
- status indicators and compact cards

Confirmed visual cues:

- the app is more operational than promotional
- compact informational cards and pilled status labels are core UI language
- call / messaging states require a stronger communication component set than the patient screens
- the workflow prioritizes patient context and actionability over decorative branding

### 5. Doctor desktop

The doctor desktop reference is less complete than the patient desktop reference but still confirms the role-specific desktop shell:

- closer to a workflow dashboard than a marketing page
- role-specific navigation and shell patterns
- appointment management concepts and patient data density
- desktop-first composition with more surface area and richer metadata

This aligns with the architecture guidance that the desktop variants allow more dense data presentation and side-by-side workflow actions.

## Observed token-like values from the SVG source

These are design-proven values visible in the source SVGs. They should be treated as evidence, not final production specification until the canonical design source is available.

- Blue primary action: `#0025BF`
- Light surface background: `#FBF8FF`
- Near-black text / icon: `#1A1B24`
- Border / neutral gray: `#747878`
- Yellow accent / highlight: `#FFC107`
- Facebook blue: `#1877F2`
- Google-style red / yellow / green / blue color blocks are part of the credential social component evidence, not a general product brand palette

No exact font family is reliably established from the SVG raster exports alone.

## Design system implications

### Navigation

The references support the following shared component families documented in the architecture:

- PublicHeader
- MobileHeader
- DesktopSidebar
- MobileBottomNavigation
- BackButton

### Actions

The references support:

- PrimaryButton
- SecondaryButton
- TextButton
- IconButton

The primary action treatment is consistently blue and rounded, often pill-shaped or strongly rounded.

### Data and feedback

The references support:

- AppointmentCard
- PatientCard
- StatusBadge
- NotificationItem
- ProfileSummary
- EmptyState
- LoadingState
- ConfirmationDialog

### Forms

The references support the same form vocabulary already defined in the design-system documents:

- TextInput
- PasswordInput
- Select
- DatePicker
- TimePicker
- Checkbox
- Toggle
- FormField
- ValidationMessage

## Responsive behavior

The references strongly support the platform strategy already defined in the product blueprint:

- Mobile layouts prioritize stacked, full-screen, stepwise flows.
- Desktop layouts prioritize persistent shell navigation and dense data surfaces.
- The same feature semantics remain constant across both views, but the layout composition changes.

This means the implementation should reuse the same semantic components and adapt only the composition pattern for mobile vs desktop.

## Known unresolved decisions

The design references provide strong direction but do not finalize the canonical implementation source. The current unresolved items remain:

- canonical font family
- exact brand token values beyond the observed source values
- icon set and asset ownership
- final source-of-truth Figma or exported design asset to become the production authority

## Implementation guidance

- Match the hierarchy and layout of the supplied SVG references.
- Preserve the same component semantics across mobile and desktop.
- Do not redesign the screens into a generic healthcare template.
- Treat the SVG as the reference of record for visual structure.
- Use semantic tokens, not hard-coded page-specific styling.
- Wait for canonical design-source confirmation before finalizing exact production color and font values.

This analysis is complete for the current task and is intentionally limited to design evidence already present in the repository.
