FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY services/notification-service ./services/notification-service

RUN pnpm install --filter @staypilot/notification-service... --frozen-lockfile || pnpm install --filter @staypilot/notification-service...
RUN pnpm --filter @staypilot/notification-service... build

EXPOSE 4006
CMD ["node", "services/notification-service/dist/server.js"]
