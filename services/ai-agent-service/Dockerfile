FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY packages ./packages
COPY services/ai-agent-service ./services/ai-agent-service

RUN pnpm install --filter @staypilot/ai-agent-service... --frozen-lockfile --fetch-retries 5 --fetch-retry-mintimeout 20000 --fetch-retry-maxtimeout 120000 --network-concurrency 4
RUN pnpm --filter @staypilot/ai-agent-service... build

EXPOSE 4007
CMD ["node", "services/ai-agent-service/dist/server.js"]
