# Secrets and Security

## Purpose

Define how GoodHealth should handle secrets and secure configuration.

## Secrets must never be committed

- Do not add secret values to source control.
- Do not store API keys, passwords, or tokens in code.
- Use environment variables, secret managers, or deployment platform secret storage.

## Server-only secrets

These values must remain on the server and never be exposed to the client:

- `DATABASE_URL`
- `AUTH_SECRET`
- `AUTH_PROVIDER_URL`
- `AUTH_CLIENT_ID`
- `AUTH_CLIENT_SECRET`
- `EMAIL_API_KEY`
- `SMS_API_KEY`
- `SMS_API_SECRET`
- `PAYMENT_SECRET_KEY`
- `STORAGE_SECRET_ACCESS_KEY`
- `VIDEO_API_SECRET`
- `ERROR_TRACKING_API_KEY`
- `MONITORING_API_KEY`
- `DEPLOYMENT_TOKEN`
- `DNS_PROVIDER_API_KEY`

## Public client variables

Only expose non-sensitive values to the frontend. Examples:

- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_ANALYTICS_ID`

Do not include secret keys or private endpoints in frontend public variables.

## Local development handling

- Use `.env` files to store local secrets during development.
- Keep `.env` out of version control by adding it to `.gitignore`.
- Use a `.env.example` file for variable names only.

## Production secret handling

- Use deployment platform secret stores or a dedicated secret management service.
- Avoid storing secrets in source repositories or deploy manifests.
- Use different secrets for local, staging, and production environments.

## Secret rotation

- Rotate secrets periodically and after any suspected exposure.
- Update environment variables in the secret store and redeploy.
- Revoke old credentials if possible.

## API key exposure prevention

- Never use server-only secrets in client-side builds.
- Keep API call credentials in backend services.
- Use proxied backend endpoints for third-party services when needed.
- Do not embed private keys in JavaScript sent to the browser.
