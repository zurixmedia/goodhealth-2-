# Authorization Architecture

## Summary

Authorization enforces role-based and resource-based access controls. Never rely solely on frontend routes — enforce on backend.

## Roles (from product blueprint)

- `patient` — standard consumer account
- `doctor` — verified medical provider
- `clinic_admin` — administers clinic data and staff
- `system_admin` — platform administrators
- `billing_admin` — finance and billing operations

## Permission model

- Combine Role + Permission: roles are coarse-grained; permissions are fine-grained flags (e.g., `appointments.create`, `messages.read_all`)
- Use attribute-based access control for resource ownership checks (e.g., `appointment.user_id == current_user.id`)

## Enforcement

- Middleware: `authorize(requiredPermission)` that checks role and resource predicates
- Policy files: centralize resource policies close to domain services

## Least privilege

- Default deny policy; explicitly grant permissions where needed

## Delegation and scopes

- Support temporary delegation (e.g., family member access) via explicit consent records
- Use scoped tokens for third-party integrations where necessary

## Admin tooling

- Admin endpoints require `system_admin` and are logged/audited

## Auditing

- Log authorization decisions and deny events for security reviews

## Next steps

- Define a permissions matrix mapping UI actions to backend permissions
- Seed dev environment with example roles and minimal permissions
