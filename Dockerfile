# syntax=docker/dockerfile:1
FROM node:26-slim AS build
WORKDIR /app
# Node 25+ no longer bundles corepack. It pins pnpm to package.json's packageManager field.
RUN npm install -g corepack && corepack enable

# Dependencies first: this layer and the pnpm store survive a build that only changes source code.
# `pnpm fetch` needs only the lockfile; the install after the source copy then runs offline (postinstall runs
# `nuxt prepare`, which needs the sources).
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=sirlano-pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm fetch --frozen-lockfile
COPY . .
RUN --mount=type=cache,id=sirlano-pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --offline

# Only the public site settings reach the build. Prerendered pages keep the values they were built with (robots
# noindex on staging, canonical URLs), so Coolify must give these two at build time too. Secrets never come here: they
# reach the server at runtime as NUXT_* variables, and a value given to the build would be written into the bundle.
ARG NUXT_SITE_URL
ARG NUXT_SITE_ENV
RUN pnpm build

FROM node:26-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOST=0.0.0.0
COPY --from=build /app/.output ./.output
COPY --from=build /app/scripts/healthcheck.mjs ./healthcheck.mjs
# @nuxt/content rebuilds its SQLite database in .data/ at runtime, so the non-root user must be able to write there.
RUN mkdir -p .data && chown node:node .data
USER node
EXPOSE 3000
# Coolify can use this image check without curl or wget in the runtime stage.
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD ["node", "healthcheck.mjs"]
CMD ["node", ".output/server/index.mjs"]
