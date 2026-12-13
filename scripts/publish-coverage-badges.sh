#!/bin/sh
set -eu

git fetch origin refs/heads/main
if [ "$(git rev-parse FETCH_HEAD)" != "$GITHUB_SHA" ]; then
  echo "A newer main commit exists; skipping stale coverage badges."
  exit 0
fi

set +e
git ls-remote --exit-code --heads origin refs/heads/badges >/dev/null
status=$?
set -e
if [ "$status" -eq 0 ]; then
  git fetch origin refs/heads/badges
  parent=$(git rev-parse FETCH_HEAD)
elif [ "$status" -eq 2 ]; then
  parent=
else
  exit "$status"
fi

export GIT_INDEX_FILE="$RUNNER_TEMP/coverage-badges-index"
git read-tree --empty
git add -f coverage-badges
tree=$(git write-tree)
if [ -n "$parent" ] && [ "$(git rev-parse "$parent^{tree}")" = "$tree" ]; then
  echo "Coverage badges are unchanged."
  exit 0
fi

export GIT_AUTHOR_NAME="github-actions[bot]"
export GIT_AUTHOR_EMAIL="41898282+github-actions[bot]@users.noreply.github.com"
export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME"
export GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"
if [ -n "$parent" ]; then
  commit=$(git commit-tree "$tree" -p "$parent" -m "Update coverage badges")
else
  commit=$(git commit-tree "$tree" -m "Create coverage badges")
fi
git push origin "$commit:refs/heads/badges"
