# Testing Strategy

- **Unit Tests**: `tests/unit/` inside each service using Vitest.
- **Integration Tests**: `tests/integration/` inside each service testing HTTP routes and Prisma repositories.
- **E2E Tests**: `tests/e2e/` at the monorepo root verifying cross-service flows through the API Gateway.
- Run all tests via Turborepo: `pnpm test`.
