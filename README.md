# StayPilot AI

> Multi-Tenant AI-Powered PG (Paying Guest) Management SaaS Platform

StayPilot AI is an internal operations and management platform for PG owners, wardens, and residents. Built with a Turborepo TypeScript monorepo, Next.js App Router frontend, 9 independent Node.js/Express microservices, PostgreSQL with `pgvector`, Redis/BullMQ, and an abstraction-first AI Agent service supporting both Google Gemini and local Ollama models.

## Architecture Overview

- **Frontend (`apps/frontend`)**: Next.js (App Router), React, TypeScript, Tailwind CSS, Redux Toolkit, TanStack Query, Axios (`:3000`)
- **API Gateway (`services/api-gateway`)**: Centralized routing, JWT verification, rate limiting, tenant context forwarding (`:4000`)
- **Microservices (`services/*`)**:
  - `auth-service` (`:4001`) — Authentication, JWT, RBAC, tenant onboarding
  - `property-service` (`:4002`) — Properties, floors, rooms, beds, availability
  - `resident-service` (`:4003`) — Resident onboarding, bed allocation, check-in/out
  - `billing-service` (`:4004`) — Rent config, monthly invoices, payments, deposits
  - `ticket-service` (`:4005`) — Complaints, maintenance requests, AI classification
  - `notification-service` (`:4006`) — Email & in-app notifications via BullMQ
  - `ai-agent-service` (`:4007`) — Owner AI assistant, RAG, MCP tools, Gemini/Ollama abstraction
  - `document-service` (`:4008`) — Upload, parsing, chunking, embeddings, vector storage
- **Shared Packages (`packages/*`)**: Lightweight shared types, errors, logger, auth helpers, validation, utils, ESLint & TypeScript configs.

## Quick Start (Local Development)

1. **Prerequisites**: Node.js >= 20, pnpm >= 9, Docker & Docker Compose.
2. **Environment**:
   ```bash
   cp .env.example .env
   ```
3. **Start Infrastructure (PostgreSQL + pgvector & Redis)**:
   ```bash
   docker compose -f docker-compose.dev.yml up -d
   ```
4. **Install Dependencies**:
   ```bash
   pnpm install
   ```
5. **Run All Services in Development**:
   ```bash
   pnpm dev
   ```

## Full Docker Compose Stack

```bash
docker compose up --build
```

## Documentation

See the [`docs/`](./docs) directory for detailed architecture, database design, API documentation, AI/RAG/MCP design, security, and AWS deployment guides.
