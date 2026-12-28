# Local Setup Guide

1. Install Node.js >= 20, pnpm >= 9, and Docker Desktop.
2. Copy environment variables: `cp .env.example .env`
3. Start PostgreSQL (pgvector) & Redis: `docker compose -f docker-compose.dev.yml up -d`
4. Install dependencies: `pnpm install`
5. Generate Prisma clients and run dev servers: `pnpm dev`
6. Verify health endpoints: `./scripts/health-check-all.sh`
