# Multi-Tenancy Strategy

- Every user belongs to a `tenantId`.
- `api-gateway` verifies the JWT and injects `x-tenant-id`, `x-user-id`, `x-user-role`, and `x-user-email` headers for downstream services.
- Downstream services extract context via `@staypilot/shared-auth` (`extractTenantContext`) and filter all database queries and vector searches by `tenantId`.
