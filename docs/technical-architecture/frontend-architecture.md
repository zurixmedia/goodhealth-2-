# Frontend Architecture

## Summary

Frontend is implemented as a single Next.js monorepo that contains public marketing pages, authenticated Patient and Doctor branches, and shared component libraries.

## Project layout

- `apps/web/` — Next.js application (entry point)
- `packages/ui/` — shared component library and design tokens
- `packages/utils/` — shared utilities (date formatting, API client)
- `packages/hooks/` — shared React hooks (auth, forms, feature-flag)

## Routing and branch strategy

- Public routes: `/`, `/pricing`, `/help`
- Auth routes: `/auth/*` (sign-in, sign-up, password)
- Patient branch: `/patient/*`
- Doctor branch: `/doctor/*`
- Shared components: use folder-based imports from `packages/ui`

## Data fetching

- Server rendering for landing and SEO pages via `getStaticProps`/`getServerSideProps` where appropriate
- Client-driven queries for authenticated areas using React Query (`@tanstack/react-query`)

## Build and bundling

- Use Next.js app routes and optimized images
- Keep server-only code (secrets, private SDKs) on the backend; never import server secrets into frontend

## Component strategy

- Design tokens: color, spacing, typography in `packages/ui/tokens`
- Atomic components: `Button`, `Input`, `Avatar`, `Shell`, `TopNav`
- Platform-specific composition: small wrappers to adapt components for mobile vs desktop shells

## Styles

- Tailwind CSS with semantic design tokens OR CSS Modules for critical isolated components

## API client

- Use a thin API client wrapper that includes auth token handling and consistent error mapping
- Expose typed hooks to UI via `packages/hooks/useApi` and `useAuth`

## Authentication UX

- In-house auth: login, signup, password reset flows should defer to backend endpoints for all verification and token issuance
- Token storage: use httpOnly cookies for session tokens or short-lived JWT in cookie to reduce XSS exposure

## Local development

- Use `NEXT_PUBLIC_API_URL` to point to local backend
- Mock services via MSW (Mock Service Worker) for offline UI development and visual QA

## Testing

- Unit: Jest + React Testing Library
- Visual: Playwright visual checks against SVG references (see `docs/design/visual-fidelity-rules.md`)

## Accessibility

- Use semantic HTML, proper labels, focus management, and keyboard navigation
- Run automated a11y checks during CI
