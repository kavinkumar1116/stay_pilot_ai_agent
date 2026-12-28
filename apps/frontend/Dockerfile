FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY apps/frontend ./apps/frontend

RUN pnpm install --filter @staypilot/frontend... --frozen-lockfile || pnpm install --filter @staypilot/frontend...
RUN pnpm --filter @staypilot/frontend build

EXPOSE 3000
CMD ["pnpm", "--filter", "@staypilot/frontend", "start"]
