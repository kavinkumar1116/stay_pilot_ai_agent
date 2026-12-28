FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY services/property-service ./services/property-service

RUN pnpm install --filter @staypilot/property-service... --frozen-lockfile || pnpm install --filter @staypilot/property-service...
RUN pnpm --filter @staypilot/property-service... build

EXPOSE 4002
CMD ["node", "services/property-service/dist/server.js"]
