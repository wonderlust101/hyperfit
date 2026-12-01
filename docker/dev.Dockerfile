# Local development and tests only; production images come with HF-22.
FROM node:26.14.0-trixie-slim
COPY --from=oven/bun:1.4.5-slim /usr/local/bin/bun /usr/local/bin/bun
ENV NEXT_TELEMETRY_DISABLED=1
RUN mkdir /app && chown node:node /app
WORKDIR /app
USER node

COPY --chown=node:node package.json bun.lock bunfig.toml ./
COPY --chown=node:node apps/api/package.json apps/api/
COPY --chown=node:node apps/web/package.json apps/web/
COPY --chown=node:node packages/config/package.json packages/config/
COPY --chown=node:node packages/contracts/package.json packages/contracts/
COPY --chown=node:node packages/db/package.json packages/db/
RUN bun install --frozen-lockfile

COPY --chown=node:node . .
