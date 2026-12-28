FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY services/ai-agent-service ./services/ai-agent-service

RUN pnpm install --filter @staypilot/ai-agent-service... --frozen-lockfile || pnpm install --filter @staypilot/ai-agent-service...
RUN pnpm --filter @staypilot/ai-agent-service... build

EXPOSE 4007
CMD ["node", "services/ai-agent-service/dist/server.js"]
