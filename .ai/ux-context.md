# GoodHealth UX Context

## What am I building?

A healthcare UX that feels coherent across patient and doctor workflows while respecting platform differences.

## UX principles

- Preserve consistency in terminology, screen hierarchy, and feature boundaries.
- Use two navigation layers: primary destination navigation and contextual navigation.
- Match the supplied design reference hierarchy and spacing.
- Show explicit loading, empty, error, and success states.
- Do not create separate routes for every modal or transient state.
- Support role-aware navigation without leaking unauthorized screens.

## Platform UX differences

### Mobile

- Compact full-screen flows
- Bottom navigation or tab bar for authenticated patient use
- Step-by-step onboarding and booking flows
- Explicit success/no-result states

### Desktop

- Persistent sidebar or shell navigation
- Higher information density
- Table and card-rich management screens
- Modal dialogs for edits, rescheduling, and confirmations

## Confirmed UX states

- Authentication: initial, loading, invalid email, incorrect password, requested recovery, code sent, expired code, reset success.
- Patient onboarding: plan selection, family membership, payment, health questionnaire, account created.
- Appointment booking: searching, results found, no results, selected, date/time selected, confirmation, success.
- Profile: populated, partial completion, no photo.
- Subscriptions: single membership, family membership, no active subscription, payment method absent.

## What the UX should avoid

- Inventing unsupported workflows.
- Using inconsistent terminology across roles.
- Treating visual variants as separate routes when they are states.
- Hiding error or empty states.
