# Environment Strategy

## Purpose

Define recommended environment tiers and environment variable handling for GoodHealth.

## Environments

### Local development

- Local backend and frontend
- Use local databases or sandbox services
- Load environment variables from `.env` files
- Use server-only secrets locally via `.env` or a secret manager

### Test

- Dedicated test environment or isolated test database
- Non-production credentials
- Used for automated integration and end-to-end tests

### Staging

- Pre-production environment that mirrors production
- Uses staging credentials and data
- Validates deployments and integrations before production

### Production

- Live customer environment
- Uses production credentials and secure secret storage
- Only trusted users deploy and manage secrets

## Public frontend configuration

Use only non-sensitive variables in frontend builds.

Examples:

- `NEXT_PUBLIC_API_URL`
- `VITE_API_URL`
- `PUBLIC_ANALYTICS_ID`

Do not expose secrets such as API keys or database URLs in frontend variables.

## Server-only secrets

Keep these values server-only:

- `DATABASE_URL`
- `AUTH_SECRET`
- `EMAIL_API_KEY`
- `SMS_API_KEY`
- `PAYMENT_SECRET_KEY`
- `STORAGE_SECRET_ACCESS_KEY`
- `VIDEO_API_SECRET`
- `DEPLOYMENT_TOKEN`

## Variable usage

- Local development: `.env` or local secret manager
- Test/staging/production: environment variables managed by deployment platform or secret store
- Do not commit secrets to version control

## Recommended strategy

- Use `.env.example` to share variable names, not values.
- Keep environment-specific values outside source control.
- Treat frontend public variables as safe only when they contain no secrets.
- Use different credentials for local/test/staging/production.
