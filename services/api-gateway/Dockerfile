FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY packages ./packages
COPY services/api-gateway ./services/api-gateway

RUN pnpm install --filter @staypilot/api-gateway... --frozen-lockfile --fetch-retries 5 --fetch-retry-mintimeout 20000 --fetch-retry-maxtimeout 120000 --network-concurrency 4
RUN pnpm --filter @staypilot/api-gateway... build

EXPOSE 4000
CMD ["node", "services/api-gateway/dist/server.js"]
