# The Storybook, as static files. From the root of the repository:
#   docker build -f apps/storybook/Dockerfile -t storybook .
#   docker run --rm -p 8080:8080 storybook

FROM oven/bun:1.4.5-slim AS bun

# Node runs the build, as in the CI.
FROM node:24-slim AS build
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /repo
COPY . .
# Scripts skipped (git hooks): Turborepo builds the tokens and the fonts.
RUN ln -s bun /usr/local/bin/bunx && bun install --frozen-lockfile --ignore-scripts
RUN STORYBOOK_DISABLE_TELEMETRY=1 bun run build --filter=@guillaumecatel/storybook

FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY apps/storybook/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/storybook/storybook-static /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
