FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY services/auth-service ./services/auth-service

RUN pnpm install --filter @staypilot/auth-service... --frozen-lockfile || pnpm install --filter @staypilot/auth-service...
RUN pnpm --filter @staypilot/auth-service... build

EXPOSE 4001
CMD ["node", "services/auth-service/dist/server.js"]
