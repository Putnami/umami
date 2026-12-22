# The Putnami executable is built for glibc: Debian-based images, not Alpine.
ARG NODE_IMAGE_VERSION="22.23.5-bookworm-slim"
ARG PNPM_VERSION="12.3.4"
# Keep in sync with the prisma/@prisma/* versions in package.json
ARG PRISMA_VERSION="7.10.0"

# Install dependencies only when needed
FROM node:${NODE_IMAGE_VERSION} AS deps
ARG PNPM_VERSION

# The build context is the workspace root (the app lives in apps/web).
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY apps/web/package.json ./apps/web/
# Workspace packages (@umami/api-client, @umami/mcp) must be present for a frozen install.
COPY packages/api-client/package.json ./packages/api-client/
COPY packages/mcp/package.json ./packages/mcp/
COPY packages/mcp/bin ./packages/mcp/bin/
RUN npm install -g pnpm@${PNPM_VERSION}

RUN printf 'strictDepBuilds: false\n' >> pnpm-workspace.yaml

RUN pnpm install --frozen-lockfile

# Rebuild the source code only when needed
FROM node:${NODE_IMAGE_VERSION} AS builder
ARG PNPM_VERSION
WORKDIR /app
# build:openapi shells out to pnpm, so the builder stage needs it too
RUN npm install -g pnpm@${PNPM_VERSION}
# Bun runs the Putnami build.
RUN npm install -g bun
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/web/node_modules ./apps/web/node_modules
COPY --from=deps /app/packages/api-client/node_modules ./packages/api-client/node_modules
COPY --from=deps /app/packages/mcp/node_modules ./packages/mcp/node_modules
COPY . .

ARG BASE_PATH

ENV BASE_PATH=$BASE_PATH
ENV DATABASE_URL="postgresql://user:pass@localhost:5432/dummy"

ARG SKIP_BUILD_GEO
ENV SKIP_BUILD_GEO=$SKIP_BUILD_GEO

RUN pnpm --dir apps/web build:docker

# Production image: the executable, its static files and the scripts it starts with
FROM node:${NODE_IMAGE_VERSION} AS runner
WORKDIR /app

ARG NODE_OPTIONS
ARG PNPM_VERSION
ARG PRISMA_VERSION

ENV NODE_ENV=production
ENV NODE_OPTIONS=$NODE_OPTIONS

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 umami
# Bootstrap pnpm with the bundled npm, then remove npm in the same layer so the
# vulnerable packages vendored inside the npm CLI are not shipped in the final
# image. pnpm is the only package manager needed at build and runtime.
RUN set -x \
    && apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/* \
    && npm install -g pnpm@${PNPM_VERSION} \
    && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

RUN echo {} > package.json

# Apply the shared security overrides to the runner's separate dependency install.
COPY pnpm-workspace.yaml /tmp/pnpm-workspace.yaml
RUN printf "allowBuilds:\n  '@prisma/engines': true\n  prisma: false\nverifyDepsBeforeRun: false\n" > pnpm-workspace.yaml \
    && awk '/^overrides:/{f=1;print;next} f&&/^[^ #]/{f=0} f' /tmp/pnpm-workspace.yaml >> pnpm-workspace.yaml \
    && rm /tmp/pnpm-workspace.yaml

# Script dependencies
RUN pnpm add npm-run-all dotenv chalk semver \
    prisma@${PRISMA_VERSION} \
    @prisma/client@${PRISMA_VERSION} \
    @prisma/adapter-pg@${PRISMA_VERSION}

# Assert the @prisma/engines postinstall actually downloaded the engine
# binaries. If pnpm blocked the build script (e.g. allowBuilds not honored by
# the installed pnpm version), prisma would try to download engines at runtime
# as the non-root user and fail with a permissions error.
RUN ls node_modules/.pnpm/@prisma+engines@${PRISMA_VERSION}/node_modules/@prisma/engines/*engine* \
    || (echo "ERROR: Prisma engine binaries missing - @prisma/engines postinstall was blocked" && exit 1)

COPY --from=builder /app/apps/web/prisma ./prisma
COPY --from=builder /app/apps/web/prisma.config.ts ./prisma.config.ts
COPY --from=builder /app/apps/web/scripts ./scripts
COPY --from=builder /app/apps/web/generated ./generated
COPY --from=builder --chown=umami:nodejs /app/apps/web/public ./public
COPY --from=builder --chown=umami:nodejs /app/apps/web/.gen/public ./.gen/public
COPY --from=builder --chown=umami:nodejs /app/apps/web/dist/serve.bundled-linux-x64 ./serve

USER umami

EXPOSE 3000

ENV PORT=3000

CMD ["sh", "scripts/start-docker.sh"]
