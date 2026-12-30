
FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY packages ./packages
COPY apps/frontend ./apps/frontend

RUN pnpm install --filter @staypilot/frontend... --frozen-lockfile --fetch-retries 5 --fetch-retry-mintimeout 20000 --fetch-retry-maxtimeout 120000 --network-concurrency 4

# Use Nginx as the same-origin API proxy
ARG NEXT_PUBLIC_API_URL=/api/v1
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

RUN pnpm --filter @staypilot/frontend build

EXPOSE 3000
CMD ["pnpm", "--filter", "@staypilot/frontend", "start"]

