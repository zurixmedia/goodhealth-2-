# 07 — Design System

This document records visual patterns that are visible in the supplied references. Exact token values should be extracted from the source design files/Figma before final implementation rather than guessed from screenshots.

## Visual direction

The references consistently communicate:
- healthcare/medical identity
- light, clean surfaces
- strong blue primary actions
- pale lavender/near-white backgrounds in the supplied mobile UI
- yellow/gold accent usage in headings/section markers and the landing footer
- rounded cards and controls
- high information density in authenticated mobile screens
- clear status badges and appointment metadata

## Typography

The final font family is **not reliably established by the supplied SVG raster views alone**.

Do not substitute a font permanently until the actual design source/font specification is confirmed.

Define semantic tokens:

```text
display
heading-xl
heading-lg
heading-md
body
body-sm
label
caption
button
```

## Color roles

Use semantic names rather than hard-coded colors throughout components:

```text
primary
primary-hover
primary-soft
text-primary
text-secondary
surface
surface-muted
border
success
warning
error
info
accent
```

The supplied references visibly use a strong blue as a primary action color and pale background surfaces. Exact production hex values should come from the canonical design source.

## Component families

Build shared components before duplicating them:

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

## Responsive principle

Use the same component semantics across mobile and desktop but allow composition/layout to change.

Example:

```text
Mobile:
Header
Content
BottomNavigation

Desktop:
Sidebar
Header
Content
```

The underlying feature remains the same.

## Design fidelity rule

When implementing a supplied reference:
1. Match hierarchy.
2. Match spacing rhythm.
3. Match component shape.
4. Match typography hierarchy.
5. Match imagery/icon placement.
6. Match interaction states.
7. Only then optimize implementation details.

## Patient desktop-specific patterns

The Patient Desktop reference adds these reusable patterns:

### Desktop application shell
- persistent left sidebar
- selected navigation item with highlighted background/accent
- authenticated user/profile area
- top-right account/notification controls
- floating help/chat action

### Dashboard cards
The dashboard uses compact cards for:
- appointment counts/status
- profile completion
- subscription management
- onboarding prompts

### Appointment tables
Appointment management uses:
- search/filter
- table/list rows
- status indicators
- action links such as reschedule/cancel
- analytics/summary area

### Booking workflow
The booking UI combines:
- search
- hospital list
- doctor selection
- calendar
- time selection
- appointment summary
- success confirmation

### Subscription UI
Subscription screens combine:
- plan comparison
- active plan summary
- family-member information
- payment method
- payment history
- upgrade/cancel actions

### Profile states
The reference demonstrates that profile completion is a first-class state:
- high completion with profile image
- lower completion without profile image

The UI should not treat the percentage as decorative only; it should correspond to defined completion criteria.

## Patient mobile patterns

The source shows mobile-first full-screen onboarding/payment/success states, compact headers, card-based appointments/subscriptions, blue primary actions, yellow/gold accents, date/time selection, and explicit empty/no-result/success states. Reuse semantic tokens and components from the shared design system while allowing mobile-specific composition.
