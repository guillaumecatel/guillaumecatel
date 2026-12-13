/**
 * Compares two builds of the tokens and prints a Markdown report: added,
 * removed and changed tokens (per theme, scheme and density), and the
 * component styles that read them.
 *
 *   bun scripts/diff-tokens.ts <base dist dir> <head dist dir> [components src dir]
 *
 * Removing or renaming a token is a breaking change: the report flags it so the
 * changeset can be a major bump. The comparison lives in `lib/token-diff.ts`.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import {
  diffTokens,
  type Resolver,
  readersOf,
  renderReport,
} from './lib/token-diff'

const [baseDir, headDir, componentsDir] = process.argv.slice(2)
if (!baseDir || !headDir) {
  console.error(
    'usage: diff-tokens.ts <base dist> <head dist> [components src]',
  )
  process.exit(2)
}

const load = async (dir: string) =>
  (await import(pathToFileURL(resolve(dir, 'tokens.js')).href))
    .resolver as Resolver

const [base, head] = await Promise.all([load(baseDir), load(headDir)])

// Component styles reading a token directly (`--ds-<id>`).
const styleFiles: { name: string; source: string }[] = []
if (componentsDir && statSync(componentsDir, { throwIfNoEntry: false })) {
  for (const entry of readdirSync(componentsDir)) {
    for (const file of ['styles.ts', 'index.ts']) {
      const path = join(componentsDir, entry, file)
      if (statSync(path, { throwIfNoEntry: false })) {
        styleFiles.push({ name: entry, source: readFileSync(path, 'utf8') })
      }
    }
  }
}

console.log(
  renderReport(diffTokens(base, head), (id) => readersOf(id, styleFiles)),
)
// Exit 0: the report informs, the contrast and structure checks gate the build.
