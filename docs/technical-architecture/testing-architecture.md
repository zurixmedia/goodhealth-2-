# Testing Architecture

## Testing pyramid

- Unit tests: fast, isolated logic tests (Jest)
- Integration tests: database and service integration (use test DB instances)
- End-to-end tests: Playwright executing core flows against staging

## Test data

- Use fixtures and factories for deterministic tests
- Avoid PHI in test data — use synthetic data only

## CI

- Run unit and lint on every PR
- Run selected integration tests on merge to `main` or on nightly builds
- Run full E2E suite against staging before production release

## Visual regression

- Use Playwright to capture screenshots of implemented pages and compare against approved references

## Contract tests

- Use OpenAPI-based contract checks between frontend and backend

## Mocks and sandboxes

- Use MSW for frontend dev and unit testing
- Provide local mock adapters for third-party services

## Coverage thresholds

- Aim for >70% unit coverage on domain logic; rely on integration and E2E to cover full-stack behaviors

## Next steps

- Provide CI templates and test DB provisioning steps in `docs/` before implementation begins
