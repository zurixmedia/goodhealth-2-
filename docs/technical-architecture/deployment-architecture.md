# Deployment Architecture

## Frontend

- Host: Vercel (LOCKED)
- Preview deployments for PRs
- Production deployment via protected branch (`main`)
- Environment variables: use Vercel project secrets for production values

## Backend

- Recommended: Render / AWS ECS / AWS Elastic Beanstalk for Node.js services
- CI: GitHub Actions for build/test and deployment orchestration
- Blue/green or canary deployments recommended for production

## Database migrations

- Run migrations as part of deployment pipeline with an explicit migration job
- Prefer manual gate for destructive migrations in production

## Secrets and tokens

- Store deployment tokens in CI secrets and cloud secret manager

## Release process

1. PR -> automated tests -> preview deploy (frontend) + staging backend deploy
2. QA sign-off on staging
3. Merge to `main` triggers production pipeline
4. Run non-destructive DB migrations, deploy backend, deploy frontend

## Rollbacks

- Use platform features to rollback to previous stable release
- Keep backups and reversible migrations where possible

## Next steps

- Finalize backend hosting provider (needs human decision)
- Add CI/CD templates to repo when implementation begins
