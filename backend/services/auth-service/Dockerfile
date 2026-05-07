FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat curl
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

FROM base AS deps
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml* ./
COPY packages/ ./packages/
COPY backend/services/auth-service/package.json ./backend/services/auth-service/
RUN pnpm install --frozen-lockfile --filter=@aoneall/auth-service...

FROM deps AS builder
COPY backend/services/auth-service/ ./backend/services/auth-service/
COPY database/prisma/ ./database/prisma/
RUN cd backend/services/auth-service && pnpm db:generate && pnpm build

FROM base AS runner
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nodeuser
COPY --from=builder --chown=nodeuser:nodejs /app/backend/services/auth-service/dist ./dist
COPY --from=builder --chown=nodeuser:nodejs /app/node_modules ./node_modules
USER nodeuser
EXPOSE 3001
HEALTHCHECK --interval=30s --timeout=5s CMD curl -f http://localhost:3001/health || exit 1
CMD ["node", "dist/main.js"]
