FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY services/api-gateway ./services/api-gateway

RUN pnpm install --filter @staypilot/api-gateway... --frozen-lockfile || pnpm install --filter @staypilot/api-gateway...
RUN pnpm --filter @staypilot/api-gateway... build

EXPOSE 4000
CMD ["node", "services/api-gateway/dist/server.js"]
