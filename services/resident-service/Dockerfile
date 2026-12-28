FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY services/resident-service ./services/resident-service

RUN pnpm install --filter @staypilot/resident-service... --frozen-lockfile || pnpm install --filter @staypilot/resident-service...
RUN pnpm --filter @staypilot/resident-service... build

EXPOSE 4003
CMD ["node", "services/resident-service/dist/server.js"]
