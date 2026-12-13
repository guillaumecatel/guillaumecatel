#!/usr/bin/env sh
# Runs the visual regression tests in the Playwright image used by the CI, so
# screenshots match the committed Linux baselines whatever the host OS.
#
#   bun run test:visual:docker        # compare with the baselines
#   bun run test:visual:docker -u     # update the baselines
#
# The repository is copied into the container (host node_modules hold native
# binaries of the host OS); the baselines are copied back afterwards.
set -eu

APP=$(cd "$(dirname "$0")/.." && pwd)
ROOT=$(cd "$APP/../.." && pwd)

# The image must ship the browsers of the Playwright version of the lockfile.
PLAYWRIGHT_VERSION=$(cd "$APP" && bun -e "console.log(require('./package.json').devDependencies.playwright)")
BUN_VERSION=$(cd "$ROOT" && bun -e "console.log(require('./package.json').packageManager.split('@')[1])")
IMAGE="mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble"

UPDATE=false
for arg in "$@"; do
  case "$arg" in -u | --update) UPDATE=true ;; esac
done

# Vitest arguments, quoted for the container's shell.
ARGS=""
for arg in "$@"; do
  ARGS="$ARGS '$(printf '%s' "$arg" | sed "s/'/'\\\\''/g")'"
done

# An update rewrites every baseline: the container starts without the Linux
# ones, so baselines of renamed or removed stories are not sent back.
EXCLUDE_LINUX=""
if [ "$UPDATE" = true ]; then EXCLUDE_LINUX="--exclude=*-linux.png"; fi

OUT=$(mktemp)
trap 'rm -f "$OUT"' EXIT

cd "$ROOT"
set +e
COPYFILE_DISABLE=1 tar -c --no-xattrs \
  --exclude=node_modules --exclude=.turbo --exclude=storybook-static \
  --exclude=coverage --exclude=dist --exclude=.git --exclude=.vitest \
  --exclude="*-darwin.png" $EXCLUDE_LINUX \
  . |
  docker run --rm -i --ipc=host -e CI=true "$IMAGE" sh -c "
    set -e
    mkdir /work && cd /work && tar -x
    npm install --silent --global bun@${BUN_VERSION} >&2
    bun install --frozen-lockfile >&2
    cd apps/storybook
    status=0
    bunx vitest run --project='visual*' $ARGS >&2 || status=\$?
    cd /work
    find . -path ./node_modules -prune -o -name '*-linux.png' -path '*__screenshots__*' -print |
      tar -c -T - 2>/dev/null
    exit \$status
  " >"$OUT"
status=$?
set -e

# Drop the host baselines before copying the new ones back.
if [ "$UPDATE" = true ] && [ "$status" -eq 0 ]; then
  find "$APP/src" -path '*__screenshots__*' -name '*-linux.png' -delete
fi

# Linux baselines back on the host.
tar -x -C "$ROOT" -f "$OUT"
exit $status
