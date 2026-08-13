# Mobile and Responsive Architecture

## Summary

Design and implement responsive patterns that align with supplied SVG references for Patient and Doctor mobile and desktop variants.

## Breakpoints

- Mobile-first approach
- Common breakpoints: `sm` (≤640px), `md` (641–768px), `lg` (769–1024px), `xl` (>1024px)

## Navigation patterns

- Mobile: bottom navigation or hamburger drawer depending on context
- Desktop: persistent side/nav shell with denser information layout

## Shells and composition

- Shared `Shell` component that adapts to role and screen size
- Keep platform-specific differences to composition layer, reuse small components

## Offline and network resilience

- Use optimistic UI where appropriate; show clear sync states
- Provide fallback when realtime is unavailable

## Native wrappers

- If building native apps later, keep component and domain logic portable via small logic packages

## Next steps

- Implement visual QA against each SVG reference and document discrepancies in `docs/design/`
