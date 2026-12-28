FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY services/billing-service ./services/billing-service

RUN pnpm install --filter @staypilot/billing-service... --frozen-lockfile || pnpm install --filter @staypilot/billing-service...
RUN pnpm --filter @staypilot/billing-service... build

EXPOSE 4004
CMD ["node", "services/billing-service/dist/server.js"]
