#!/usr/bin/env bash
set -euo pipefail

SERVICES=(
  "api-gateway:4000"
  "auth-service:4001"
  "property-service:4002"
  "resident-service:4003"
  "billing-service:4004"
  "ticket-service:4005"
  "notification-service:4006"
  "ai-agent-service:4007"
  "document-service:4008"
)

for entry in "${SERVICES[@]}"; do
  name="${entry%%:*}"
  port="${entry##*:}"
  echo -n "Checking $name (:$port)... "
  curl -sf "http://localhost:$port/health" > /dev/null && echo "OK" || echo "UNREACHABLE"
done
