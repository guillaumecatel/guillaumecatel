# Tonal, served by Node. From the root of the repository:
#   docker build -f examples/music-streaming-service/Dockerfile -t tonal .
#   docker run --rm -p 4321:4321 tonal

FROM oven/bun:1.4.5-slim AS bun

# Node runs the build, as in the CI: under Bun alone, Astro loses its server
# islands.
FROM node:24-slim AS build
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /repo
COPY . .
# Scripts skipped (git hooks): Turborepo builds the tokens and the fonts.
RUN ln -s bun /usr/local/bin/bunx && bun install --frozen-lockfile --ignore-scripts
RUN bun run build --filter=@guillaumecatel/music-streaming-service-example
WORKDIR /repo/examples/music-streaming-service
RUN bun build server.mjs --target=node --external './dist/*' --outfile=out/server.mjs \
  && mv dist out/dist

FROM node:24-alpine
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321
WORKDIR /app
COPY --from=build /repo/examples/music-streaming-service/out .
USER node
EXPOSE 4321
HEALTHCHECK CMD wget -q -O /dev/null http://127.0.0.1:4321/offline || exit 1
CMD ["node", "server.mjs"]
