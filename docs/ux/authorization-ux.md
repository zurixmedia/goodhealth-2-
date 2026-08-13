# Authorization UX

## Core distinction

Authentication answers: "Who is this user?"
Authorization answers: "What is this user allowed to do?"

## Supported boundaries

- Public boundary: marketing and authentication entry flows
- Authenticated boundary: any valid GoodHealth session
- Patient boundary: patient-only routes and resources
- Doctor boundary: doctor-only routes and resources

## Protected areas

### Public routes

- Allowed for all users, including unauthenticated applicants
- Purpose: landing, pricing, help, sign-in, sign-up

### Authenticated routes

- Require valid session
- Denied users: unauthenticated users
- Behavior: redirect to sign-in or auth entry

### Patient routes

- Require valid authenticated session and patient role
- Denied users: unauthenticated, wrong-role users, or inactive account
- Behavior: server-side authz error and redirect or forbidden handling

### Doctor routes

- Require valid authenticated session and doctor role
- Denied users: unauthenticated, wrong-role users, or inactive account
- Behavior: server-side authz error and redirect or forbidden handling

## Data access boundary

- The frontend does not serve as the primary authorization mechanism.
- The service layer and route boundaries enforce access.
- Resource ownership checks are supported for owner-specific resources.
- Organization membership checks are defined but not fully mapped to final user experience.

## Denial behavior

- Authentication required -> redirect to sign-in
- Role required -> forbidden or redirect to role-appropriate entry
- Account status not active -> restricted access
- Resource ownership denied -> resource access denied

Exact visual error UI is not specified in the current SVG references.
