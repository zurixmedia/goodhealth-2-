# Observability Architecture

## Goals

- Rapid error detection and triage
- Visibility into request flows and performance

## Components

- Error tracking: Sentry (recommended)
- Structured logging: JSON logs sent to cloud logging
- Metrics: Prometheus/Grafana or cloud-native metrics
- Tracing: OpenTelemetry for distributed traces

## Instrumentation

- Instrument API request latencies and error rates
- Add transaction traces for critical flows (auth, appointments, payments)

## Alerting

- Define SLOs and alerts for error rate and latency
- Alert on deployment failures and dangerous migrations

## Dashboards

- Provide dashboards for system health, queue sizes, and billing events

## Log retention and privacy

- Redact PHI from logs; avoid logging full user data
- Set retention according to compliance

## Next steps

- Integrate Sentry DSN into staging and production secrets
- Define SLOs and alert thresholds with stakeholders
