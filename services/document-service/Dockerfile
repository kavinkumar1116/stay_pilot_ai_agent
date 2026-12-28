FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY services/document-service ./services/document-service

RUN pnpm install --filter @staypilot/document-service... --frozen-lockfile || pnpm install --filter @staypilot/document-service...
RUN pnpm --filter @staypilot/document-service... build

EXPOSE 4008
CMD ["node", "services/document-service/dist/server.js"]
