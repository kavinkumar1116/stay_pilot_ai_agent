# Security

- **Authentication**: Short-lived JWT access tokens + refresh tokens.
- **Authorization**: RBAC (`SUPER_ADMIN`, `OWNER`, `WARDEN`, `RESIDENT`) via `assertRole`.
- **Gateway**: Helmet security headers, CORS, and Express rate limiting.
- **Validation**: Zod schemas at API boundaries.
- **Secrets**: Managed via `.env` (excluded from git); never hardcoded.
