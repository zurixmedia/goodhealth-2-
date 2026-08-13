# Technology Decision Matrix

## Frontend

### Status

- Existing repository has no detected frontend implementation.
- Technology choices should align with GoodHealth requirements and future implementation.

### Recommended options

- Framework: React with Next.js or Remix for web app routing and SSR/SSG support.
- TypeScript: Yes, for type safety and maintainability.
- Routing: Framework-native routing (Next.js file-based or Remix nested routes).
- Styling: CSS Modules, Tailwind CSS, or a component library with semantic tokens.
- Component architecture: Shared component library with role-aware composition.
- State management: React context + hooks for local state, `react-query`/`@tanstack/react-query` or SWR for server-state.
- Forms: React Hook Form.
- Validation: Zod or Yup for schema validation.
- Accessibility: ARIA patterns, semantic HTML, focus management, keyboard nav.
- Responsive implementation: responsive components and media-query-aware layouts.

### Considerations

- GoodHealth requires mobile and desktop variants, so a responsive framework is critical.
- The architecture emphasizes shared design system and state handling.
- Starting with a modern React framework supports rapid UI development.

## Backend

### Status

- No existing backend implementation detected.

### Recommended options

- Framework: Node.js with either Express/Koa or NestJS.
- Language: TypeScript.
- API style: RESTful API or optionally GraphQL if complex queries are needed.
- Validation: Zod or Joi for request validation.
- Service architecture: feature modules for auth, appointments, subscriptions, notifications, messaging, calls.
- Authentication integration: JWT/session-based auth with role-aware middleware.
- Authorization: middleware enforcing identity, role, and resource relationship.
- Testing: Jest or Vitest for unit and integration tests.

### Considerations

- GoodHealth requires protected APIs and role-aware access.
- A modular backend architecture supports patient and doctor workflows.
- REST is sufficient; GraphQL adds complexity without clear necessity.

## Database

### Status

- No existing database setup detected.

### Recommended approach

- Use a relational database as the primary database.

### Rationale

- GoodHealth has rich relationships and transactional domains: users, patients, doctors, hospitals, appointments, availability, leave, subscriptions, family membership, payments, messages, notifications, calls, verification.
- Relational databases model these relationships well and support transactional integrity.

### Recommended options

- PostgreSQL or MySQL.
- ORM: Prisma for TypeScript-first DB client, or TypeORM/Sequelize if preferred.

### Considerations

- The domain is relationship-heavy and benefits from normalized schema.
- No existing database configuration means a decision should be made now but provider account is not required yet.
