FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY services/ticket-service ./services/ticket-service

RUN pnpm install --filter @staypilot/ticket-service... --frozen-lockfile || pnpm install --filter @staypilot/ticket-service...
RUN pnpm --filter @staypilot/ticket-service... build

EXPOSE 4005
CMD ["node", "services/ticket-service/dist/server.js"]
