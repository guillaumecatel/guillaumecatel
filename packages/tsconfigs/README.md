# @guillaumecatel/tsconfigs

Shared `tsconfig.json` bases for every package and app of the monorepo.

This package is intentionally **not published**: it is consumed by other
workspaces only through Bun's workspace protocol
(`"@guillaumecatel/tsconfigs": "workspace:*"`).

## Available configurations

Each configuration is exposed as a package subpath export so it can be
referenced directly from a workspace's `tsconfig.json`:

| Export                                  | File               | Use case                                               |
| --------------------------------------- | ------------------ | ------------------------------------------------------ |
| `@guillaumecatel/tsconfigs/base`        | `base.json`        | Shared compiler options, extended by all other configs |
| `@guillaumecatel/tsconfigs/bun`         | `bun.json`         | Bun scripts and packages, not emitted (`bun` types)    |
| `@guillaumecatel/tsconfigs/bun-library` | `bun-library.json` | TypeScript packages built for the Bun runtime          |
| `@guillaumecatel/tsconfigs/node`        | `node.json`        | Node tooling (root configs, Vite config, generators)   |
| `@guillaumecatel/tsconfigs/svelte`      | `svelte.json`      | Svelte code checked by `svelte-check`, DOM types       |

## Usage

```json
// packages/my-package/tsconfig.json
{
  "extends": "@guillaumecatel/tsconfigs/bun-library",
  "compilerOptions": {
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"],
  "exclude": ["src/**/*.test.ts", "src/**/*.spec.ts"]
}
```

> **Note:** TypeScript resolves path-based options (`rootDir`, `outDir`, `include`,
> `exclude`, ...) relative to the config file that declares them, not the file
> that extends it. For that reason these options are **not** set in the shared
> configs here and must be declared in each consuming package's own
> `tsconfig.json`, as shown above.

New flavors can be added the same way: create the
new `*.json` file at the root of this package and expose it under
`exports` in [package.json](./package.json).
