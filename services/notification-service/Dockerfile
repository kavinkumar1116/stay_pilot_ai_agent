FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY packages ./packages
COPY services/notification-service ./services/notification-service

RUN pnpm install --filter @staypilot/notification-service... --frozen-lockfile --fetch-retries 5 --fetch-retry-mintimeout 20000 --fetch-retry-maxtimeout 120000 --network-concurrency 4
RUN pnpm --filter @staypilot/notification-service... build

EXPOSE 4006
CMD ["node", "services/notification-service/dist/server.js"]
