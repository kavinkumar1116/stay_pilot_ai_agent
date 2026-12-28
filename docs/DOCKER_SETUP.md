# Docker Setup

- **Development (infra only)**: `docker compose -f docker-compose.dev.yml up -d`
- **Full Stack (Nginx + Frontend + 9 Services + Postgres + Redis)**: `docker compose up --build`
- Each microservice and the frontend has its own multi-stage `Dockerfile`.
