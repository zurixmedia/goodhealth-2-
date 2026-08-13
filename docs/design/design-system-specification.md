# GoodHealth Design System Specification

## Purpose

This document defines the design-system specification inferred from the repository's SVG references and the product architecture. It is intentionally conservative: it codifies only what the references and design docs support, and it leaves open unresolved items that still require canonical source confirmation.

## Design intent

The references consistently communicate:

- a healthcare brand with clean, trusted presentation
- light surfaces and strong blue CTA emphasis
- pale lavender / off-white app surfaces on mobile
- strong, rounded control shapes
- readable status metadata and compact information cards
- clear separation between public marketing layouts and authenticated app layouts

## Token model

### Core semantic tokens

The design system should be built on semantic token names rather than direct color usage:

- primary
- primary-hover
- primary-soft
- text-primary
- text-secondary
- surface
- surface-muted
- border
- success
- warning
- error
- info
- accent

### Confirmed visual values from the SVGs

These values are directly observed in the supplied design references and are safe to use as provisional implementation references until a canonical design source is available:

- primary: `#0025BF`
- surface: `#FBF8FF`
- text-primary: `#1A1B24`
- border: `#747878`
- accent: `#FFC107`

### Typography tokens

Use semantic typography names aligned with the architecture-level specification:

- display
- heading-xl
- heading-lg
- heading-md
- body
- body-sm
- label
- caption
- button

The exact font family remains unresolved because the exported SVGs do not contain a reliable production font source.

### Spacing, radius, and elevation

The references indicate a consistent rounded UI language:

- spacing scale should follow the architecture values: xs, sm, md, lg, xl
- radius values are visibly strongly rounded on controls and cards
- full pill buttons and circular avatars are common in the SVGs
- elevation is light and subtle; the references rely on separation, not heavy shadows

Provisional observations from the SVG geometry:

- input/button radius often falls in the 7-8 px range
- pill-style buttons and avatars use 27-30 px radii
- card and container corners are consistently soft and rounded

## Component families

### Navigation

- PublicHeader
- MobileHeader
- DesktopSidebar
- MobileBottomNavigation
- BackButton

### Actions

- PrimaryButton
- SecondaryButton
- DestructiveButton
- TextButton
- IconButton

### Forms

- TextInput
- PasswordInput
- Select
- DatePicker
- TimePicker
- Checkbox
- Toggle
- FormField
- ValidationMessage

### Data

- AppointmentCard
- PatientCard
- StatusBadge
- NotificationItem
- ProfileSummary
- CallHistoryItem

### Feedback

- Toast
- InlineError
- EmptyState
- LoadingState
- ConfirmationDialog

### Communication

- MessageBubble
- ConversationHeader
- CallControls

## Platform composition rules

### Mobile composition

The mobile references imply:

- stacked, full-screen interactions
- compact cards and metadata blocks
- lower density than desktop, with stronger emphasis on sequential flows
- full-screen modal or step-based flows for onboarding and booking

### Desktop composition

The desktop references imply:

- persistent app shell with side navigation
- process-oriented dashboard layouts rather than pure marketing layouts
- denser tables/lists and summary widgets
- richer account and workflow controls in a single screen

## Role-aware behavior

The design system should remain shared, but composition should be role-aware:

- patient flows prioritize onboarding, appointment booking, billing/subscriptions, and profile completion
- doctor flows prioritize treatment operations, patient context, communication, verification, and availability
- public flows are marketing and conversion oriented

The same semantic components should be reused across all roles; only the data and layout composition should differ.

## State patterns

The design system should explicitly support:

- loading
- empty
- error
- success
- disabled
- pending

The reference set clearly supports these states in both patient and doctor contexts.

## Unresolved decisions

The following items require source confirmation before they become final implementation requirements:

- the canonical font family to use across all screens
- final full token scale beyond the values observed in the SVGs
- final icon source and stroke weight system
- canonical brand document vs exported SVG as the final design authority

## Final rule for implementation

Until the canonical source of truth is confirmed, the implementation should follow the SVG references and the architecture-backed semantic structure, but should avoid hard-coding unverified values beyond the observed provisional tokens listed here.
