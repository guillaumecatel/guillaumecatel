/**
 * Compares two builds of the tokens and prints a Markdown report: added,
 * removed and changed tokens (per theme, scheme and density), and the
 * recipes that read them.
 *
 *   bun scripts/diff-tokens.ts <base dist dir> <head dist dir> [recipes src dir]
 *
 * Removing or renaming a token is a breaking change: the report flags it so the
 * changeset can be a major bump. The comparison lives in `lib/token-diff.ts`.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import {
  diffTokens,
  type Resolver,
  readersOf,
  renderReport,
} from './lib/token-diff'

const [baseDir, headDir, recipesDir] = process.argv.slice(2)
if (!baseDir || !headDir) {
  console.error('usage: diff-tokens.ts <base dist> <head dist> [recipes src]')
  process.exit(2)
}

const load = async (dir: string) =>
  (await import(pathToFileURL(resolve(dir, 'tokens.js')).href))
    .resolver as Resolver

const [base, head] = await Promise.all([load(baseDir), load(headDir)])

// Recipes reading a token directly (`--ds-<id>`).
const styleFiles: { name: string; source: string }[] = []
if (recipesDir && statSync(recipesDir, { throwIfNoEntry: false })) {
  for (const path of readdirSync(recipesDir, {
    recursive: true,
    encoding: 'utf8',
  })) {
    if (!path.endsWith('.ts')) continue
    styleFiles.push({
      // `components/button.ts` → `button`, `shared/index.ts` → `shared`.
      name: basename(path === 'shared/index.ts' ? 'shared' : path, '.ts'),
      source: readFileSync(join(recipesDir, path), 'utf8'),
    })
  }
}

console.log(
  renderReport(diffTokens(base, head), (id) => readersOf(id, styleFiles)),
)
// Exit 0: the report informs, the contrast and structure checks gate the build.
