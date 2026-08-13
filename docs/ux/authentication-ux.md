# Authentication UX

## Sign up

### Entry

- User selects Sign up from landing or public auth route.

### Input

- Email
- Password
- Name (optional in the current foundation)
- Role may be selected or defaulted at registration time depending implementation

### Validation

- Email format is validated.
- Password must meet policy: minimum 8 characters, uppercase, lowercase, numeric requirement.
- Duplicate email is rejected.

### Success

- User account is created.
- Status is set to `PENDING_VERIFICATION` in the domain model.
- Session is not implicitly granted by the current foundation; sign-in is the normal next step.

### Failure

- Invalid email or duplicate account triggers error messaging.

### Recovery

- Correct the form and resubmit.

### Redirect

- Redirect target is not fully specified at the UX level; the route architecture supports auth entry and future onboarding.

## Sign in

### Entry

- User arrives at sign-in page or attempts protected route.

### Input

- Email
- Password

### Validation

- Invalid email or password is rejected.
- Session is created only after successful verification.

### Success

- Session token is created.
- Authenticated session persists for the configured TTL.
- User is redirected to the role-aware application boundary.

### Failure

- Validation error remains on the form state.

### Recovery

- Retry sign-in or use password recovery flow if available in a future implementation.

### Redirect

- Patient users go to patient app boundary.
- Doctor users go to doctor app boundary.

## Logout

### Entry

- User triggers logout from authenticated app.

### Input

- Current valid session token.

### Success

- Session is revoked.
- User is logged out and redirected to public landing or auth entry.

### Failure

- Missing or invalid session is treated as unsuccessful logout.

## Password recovery and reset

### Supported by implementation

- Token creation and reset logic exist in the auth service layer.

### UX status

- The visual UX is not defined by the design references.
- Flow is supported by the architecture and domain model but not by a final design reference.

## Email verification

### Supported by implementation

- Email verification token model exists.

### UX status

- The UX is not fully specified in the design references.
- The domain state includes `PENDING_VERIFICATION` and later active account status.

## Session expiration

### Behavior

- Expired or revoked sessions no longer authenticate the user.
- Server-side auth denies access.

### UX expectation

- The user should be redirected or re-authenticated when a protected route is accessed.
- Exact visual treatment is not established by a reference.

## Unauthorized access

### Behavior

- Authentication required errors and forbidden errors are returned by the authz layer.
- Route boundaries enforce auth and role roles on the server.

### UX expectation

- Redirect to sign-in or display auth/forbidden state.
- Exact UI treatment not finalized in the references.
