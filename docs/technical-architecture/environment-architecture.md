# Environment Architecture

## Environments

- `local` — developer machines
- `test` — automated test runs
- `staging` — pre-production for QA and release validation
- `production` — live environment

## Environment variable conventions

- Use uppercase snake_case for env var names
- Prefix public frontend variables with `NEXT_PUBLIC_`

Required server-only variables (examples):

- `DATABASE_URL`
- `AUTH_SECRET`
- `EMAIL_API_KEY`
- `PAYMENT_SECRET_KEY`
- `STORAGE_ACCESS_KEY_ID`
- `STORAGE_SECRET_ACCESS_KEY`
- `VIDEO_API_SECRET` (if telehealth chosen)
- `ERROR_TRACKING_API_KEY`

Public frontend vars:

- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_ANALYTICS_ID`

## Secret management

- Use deployment platform secrets or a secret manager (AWS Secrets Manager, HashiCorp Vault)
- Keep `.env.example` in repo to list expected variables
- Keep `.env.local` and other local secret files out of version control

## Local developer onboarding

- Create a `.env.local` file from `.env.example` and populate `DATABASE_URL` locally.
- Do not commit `.env.local`.
- Do not expose `DATABASE_URL` through frontend `NEXT_PUBLIC_` variables.

## CI/CD environment usage

- Store deployment tokens and keys as secure secrets in GitHub Actions or CI provider
- Avoid echoing secrets in logs

## Local developer onboarding

- Provide `scripts/bootstrap` that creates `.env` from `.env.example` and instructs developers to populate safe test values

## Migration strategy

- Run database migrations as part of deployment pipeline in staging and production with a controlled rollout

## Next steps

- Provide a minimal `.env.example` (already present) and document secrets rotation procedures
