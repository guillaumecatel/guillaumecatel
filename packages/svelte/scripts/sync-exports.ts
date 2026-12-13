/**
 * Writes one `exports` entry per module of `src/` in package.json:
 *
 *   "./accordion": {
 *     "types": "./src/accordion/index.ts",
 *     "svelte": "./src/accordion/index.ts",
 *     "default": "./src/accordion/index.ts"
 *   }
 *
 * and one per module of the groups `src/layout` and `src/utilities`
 * (`./layout/box`).
 *
 * Exports point to the sources so Storybook's docgen reads the TypeScript props
 * of the components (the args table stays empty with the compiled `dist`).
 * The package is only consumed inside the monorepo, by Vite.
 *
 *   bun scripts/sync-exports.ts           write package.json
 *   bun scripts/sync-exports.ts --check   fail when package.json is out of date
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { exportsMap, sameExports } from './lib/exports'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const PACKAGE = join(ROOT, 'package.json')
const check = process.argv.includes('--check')

/** Modules of a folder of `src/`: its folders with an `index.ts`. */
const modulesIn = (folder: string) =>
  readdirSync(join(ROOT, 'src', folder), { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        existsSync(join(ROOT, 'src', folder, entry.name, 'index.ts')),
    )
    .map((entry) => join(folder, entry.name))

// The recipes, then the components, layout components and utilities
// (`src/<group>/<name>`).
const modules = ['', 'components', 'layout', 'utilities']
  .flatMap(modulesIn)
  .sort()

const exports = exportsMap(modules)

const manifest = JSON.parse(readFileSync(PACKAGE, 'utf8'))

// Compared as data: Biome and Syncpack own the formatting of package.json.
if (sameExports(manifest.exports, exports)) {
  console.log(
    `✔ package.json exports are up to date (${modules.length} modules)`,
  )
} else if (check) {
  console.error(
    '✗ package.json exports are out of date: run `bun run sync:exports` in packages/svelte',
  )
  process.exit(1)
} else {
  writeFileSync(
    PACKAGE,
    `${JSON.stringify({ ...manifest, exports }, null, 2)}\n`,
  )
  console.log(`✔ package.json exports written (${modules.length} modules)`)
}
