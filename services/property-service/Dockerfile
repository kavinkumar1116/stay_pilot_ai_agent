FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY packages ./packages
COPY services/property-service ./services/property-service

RUN pnpm install --filter @staypilot/property-service... --frozen-lockfile --fetch-retries 5 --fetch-retry-mintimeout 20000 --fetch-retry-maxtimeout 120000 --network-concurrency 4
RUN pnpm --filter @staypilot/property-service prisma:generate
RUN pnpm --filter @staypilot/property-service... build

EXPOSE 4002
CMD ["node", "services/property-service/dist/server.js"]
