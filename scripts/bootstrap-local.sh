#!/usr/bin/env bash
set -euo pipefail

echo "Bootstrapping StayPilot AI local environment..."
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example"
fi

docker compose -f docker-compose.dev.yml up -d
echo "PostgreSQL (pgvector) and Redis started."
