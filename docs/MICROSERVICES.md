# Microservices

| Service | Port | Schema | Async Queue | Responsibility |
|---|---|---|---|---|
| `api-gateway` | 4000 | — | — | Routing, JWT verification, rate limiting, Swagger |
| `auth-service` | 4001 | `auth_schema` | — | Auth, JWT issuance, RBAC, tenant onboarding |
| `property-service` | 4002 | `property_schema` | — | Properties, floors, rooms, beds |
| `resident-service` | 4003 | `resident_schema` | — | Residents, bed allocation, check-in/out |
| `billing-service` | 4004 | `billing_schema` | BullMQ | Rent config, invoices, payments, deposits |
| `ticket-service` | 4005 | `ticket_schema` | BullMQ | Maintenance tickets & AI classification |
| `notification-service` | 4006 | `notification_schema` | BullMQ | Email & in-app notifications |
| `ai-agent-service` | 4007 | `ai_agent_schema` | BullMQ | AI assistant, RAG, MCP, Gemini/Ollama |
| `document-service` | 4008 | `document_schema` | BullMQ | Document parsing, chunking, embeddings |
