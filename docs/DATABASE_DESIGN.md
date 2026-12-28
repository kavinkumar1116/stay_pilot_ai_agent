# Database Design

StayPilot AI starts with a single PostgreSQL 16 instance (with `pgvector` enabled) using schema-per-service isolation:
- `auth_schema`
- `property_schema`
- `resident_schema`
- `billing_schema`
- `ticket_schema`
- `notification_schema`
- `ai_agent_schema` (pgvector enabled)
- `document_schema` (pgvector enabled)

Each service owns its Prisma schema (`services/<name>/prisma/schema.prisma`) and must never query another service's schema directly. Every table includes `tenantId` for strict multi-tenant isolation and indexing.
