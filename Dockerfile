# ============================================
# STAGE 1: Base Image
# ============================================
FROM oven/bun:1.3.4 AS base

USER bun
WORKDIR /usr/src/app
ENV NODE_ENV=production
ENV NEXT_OUTPUT=standalone
ENV NEXT_TELEMETRY_DISABLED=1
ENV DB_PATH=data
ENV UPLOADS_DIR=uploads
ENV OUTPUT=standalone

# ============================================
# STAGE 2: Build
# ============================================
FROM base AS builder

USER root
COPY . .
RUN chown -R bun:bun /usr/src/app

USER bun
RUN bun install --frozen-lockfile
RUN bun run build

# ============================================
# STAGE 3: Run
# ============================================
FROM base AS runner

COPY --from=builder /usr/src/app/.next/standalone ./
COPY --from=builder /usr/src/app/public ./public
COPY --from=builder /usr/src/app/.next/static ./.next/static

ENTRYPOINT ["bun", "server.js"]
