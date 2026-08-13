# 11 — Design System Architecture

## Purpose

This document defines the shared design system architecture that supports GoodHealth across mobile and desktop.

## Design principles

- Use semantic tokens for colors, typography, spacing, and elevation.
- Build reusable components once and compose them for role-specific layouts.
- Preserve design-reference fidelity by matching hierarchy, spacing, shape, typography, and interaction states.
- Treat mobile and desktop as responsive compositions of the same underlying design language.
- Represent visual variants as states rather than separate screens when possible.

## Token categories

### Typography

- display
- heading-xl
- heading-lg
- heading-md
- body
- body-sm
- label
- caption
- button

### Color roles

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

### Spacing

- spacing-xs
- spacing-sm
- spacing-md
- spacing-lg
- spacing-xl

### Elevation

- elevation-low
- elevation-mid
- elevation-high

### Border radius

- radius-sm
- radius-md
- radius-lg

## Component families

### Navigation

- PublicHeader
- MobileHeader
- DesktopSidebar
- MobileBottomNavigation
- BackButton

### Buttons and actions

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

### Data display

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

## Platform composition

### Mobile

- Header
- Content stack
- Bottom navigation
- Full-screen modals
- Compact cards and lists

### Desktop

- Sidebar + header + content layout
- Tables and grid cards
- Modal dialogs for edits/rescheduling
- Floating action elements where appropriate

## Role-specific composition

- Patient screens share the general patient component set
- Doctor screens share the general doctor component set
- Shared UI primitives are reused for forms, cards, actions, and feedback
- Role-specific screens are composed from shared primitives with distinct data and content

## State patterns

- Loading: skeleton, spinner, or placeholder
- Empty: informative illustration/text and action guidance
- Error: inline validation and retry options
- Success: confirmation messages and next steps
- Disabled: disabled buttons and fields when actions are unavailable
- Pending: status badges and progress indicators

## Accessibility

- Ensure all UI components support keyboard navigation
- Use semantic HTML or accessible analogs for mobile controls
- Include accessible labels for icons, controls, and inputs
- Expose error messages and form validation to assistive technologies

## Unresolved design decisions

- Canonical font family
- Exact design token values and hex codes
- Icon set and visual asset source
- Final design source of truth for implementation vs exported SVG
