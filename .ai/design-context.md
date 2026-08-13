# GoodHealth Design Context

## Purpose

Provide design guidance for implementation without inventing unsupported visual decisions.

## What should it look like?

- Healthcare brand with clean light surfaces and strong blue primary actions.
- Rounded cards and controls.
- Pale lavender or off-white backgrounds in mobile UI.
- Yellow/gold accents for headings and highlights.
- Clear status badges and appointment metadata.
- Consistent spacing and hierarchy.

## Design sources

- `goodhealth_product_architecture_v4/07-design-system.md`
- `docs/master-product-blueprint/11-design-system-architecture.md`

## Design system principles

- Use semantic tokens for typography, color, spacing, elevation, and radius.
- Build reusable shared components for navigation, forms, data display, feedback, and communication.
- Compose shared primitives differently for mobile and desktop.
- Represent visual variants as states, not unique routes.
- Implement responsive behavior using the same component semantics.

## Confirmed component families

- Navigation: PublicHeader, MobileHeader, DesktopSidebar, MobileBottomNavigation, BackButton.
- Buttons: PrimaryButton, SecondaryButton, DestructiveButton, TextButton, IconButton.
- Forms: TextInput, PasswordInput, Select, DatePicker, TimePicker, Checkbox, Toggle, FormField, ValidationMessage.
- Data display: AppointmentCard, PatientCard, StatusBadge, NotificationItem, ProfileSummary, CallHistoryItem.
- Feedback: Toast, InlineError, EmptyState, LoadingState, ConfirmationDialog.
- Communication: MessageBubble, ConversationHeader, CallControls.

## Unresolved design details

- Canonical font family.
- Exact color values and tokens.
- Icon set and visual asset source.
- Final source of truth for implementation vs exported SVG.
