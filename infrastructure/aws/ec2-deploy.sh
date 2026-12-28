#!/usr/bin/env bash
set -euo pipefail

# EC2 Initial Provisioning & Deployment Script for StayPilot AI
echo "Provisioning StayPilot AI on EC2..."

if ! command -v docker &> /dev/null; then
  echo "Docker not found. Please install Docker and Docker Compose v2."
  exit 1
fi

if [ ! -f .env ]; then
  echo "Missing .env file. Copy .env.example to .env and configure secrets first."
  exit 1
fi

docker compose pull
docker compose build
docker compose up -d
echo "StayPilot AI stack is running."
