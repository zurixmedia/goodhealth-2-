# Navigation Rules

## Primary navigation

- Public roots: landing, pricing, help
- Auth routes: sign-in, sign-up
- Protected boundaries: patient and doctor application branches

## Secondary navigation

- Within patient flow: dashboard, appointments, subscriptions, profile, settings
- Within doctor flow: dashboard, appointments, messaging, calls, profile, availability, leave

## Sidebar navigation

- Supported for desktop patient and doctor patterns
- Sidebar contains primary role-based destinations

## Mobile navigation

- Mobile flows use stacked views and compact navigation patterns consistent with the design reference
- Exact mobile nav structure is not fully finalized by the current design set

## Back behavior

- Back should return to the previous screen in the same flow
- Destructive navigation is not assumed for forms and appointment actions
- Exact back actions for some modal or nested flows remain unresolved

## Deep links

- Protected routes must resolve against current session and role
- Unauthorized users should be redirected or denied

## Post-action redirects

- Successful auth flows redirect to role-aware app entry
- Successful booking or profile save actions should redirect or refresh to the relevant detail state
- Final destination details remain partially unresolved in the design references
