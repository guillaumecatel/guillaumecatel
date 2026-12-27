# Changelog

## 0.2.0

No changes in this release.

## 0.1.1

No changes in this release.

## 0.1.0

### Breaking Changes

- e694bf6: Breaking: the packages move from the `@first-commit` scope to
  `@guillaumecatel`. Replace the scope in the dependencies and the imports. The
  fluid typography extension of the tokens is renamed
  `dev.guillaumecatel.fluid`.

### Minor Changes

- e694bf6: `@guillaumecatel/svelte` is an internal package: it has no build step any
  more and its exports point to the sources, compiled by the consuming app.
  `@guillaumecatel/tsconfigs` adds the `bun`, `node` and `svelte` presets, now used
  by every workspace and the root.

## 0.0.0

### Initial release

- Initial `base` and `bun-library` shared TypeScript configurations.
