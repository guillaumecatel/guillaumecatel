/**
 * Validates the token architecture and accessibility, beyond Terrazzo's lint:
 *
 * 1. Every `*.tokens.json` file is referenced by the resolver.
 * 2. Modifiers are orthogonal: a token is owned by a single set or modifier.
 * 3. Every context of a modifier defines the same tokens.
 * 4. Component tokens alias semantic tokens (never primitives); only
 *    component-specific dimensions may be documented literals.
 * 5. Every contrast pair of `contrast.config.ts` meets WCAG 2.2 AA in every
 *    theme and scheme, AAA in high contrast.
 *
 * Run after `tz build`: it reads the generated `dist/tokens.js`. The rules
 * live in `lib/token-rules.ts`.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

import { contrastPairs } from '../contrast.config'
import {
  contextIds,
  modifiers,
  owners,
  referencedFiles,
  schemes,
} from '../lib/resolver'
import {
  componentTokenErrors,
  contrastErrors,
  incompleteContexts,
  ownership,
  type TokenSet,
  unreferenced,
} from './lib/token-rules'

const SRC = fileURLToPath(new URL('../src/', import.meta.url))

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(join(dir, entry.name))
      : entry.name.endsWith('.tokens.json')
        ? [relative(SRC, join(dir, entry.name))]
        : [],
  )
const files = walk(SRC)

// 1. Unreferenced sources.
const errors = unreferenced(files, referencedFiles)

// 2. Orthogonality.
const { errors: ownershipErrors, ownerOf } = ownership(owners)
errors.push(...ownershipErrors)

// 3. Complete contexts.
for (const modifier of Object.keys(modifiers)) {
  errors.push(...incompleteContexts(modifier, contextIds(modifier)))
}

// 4. Component tokens.
for (const file of files.filter((f) => f.startsWith('components'))) {
  errors.push(
    ...componentTokenErrors(
      file,
      JSON.parse(readFileSync(join(SRC, file), 'utf8')),
    ),
  )
}

// 5. Contrast.
const { resolver } = (await import('../dist/tokens.js')) as unknown as {
  resolver: { apply(input: Record<string, string>): TokenSet }
}
let checked = 0
for (const theme of modifiers.theme) {
  for (const { name: scheme, contrast } of schemes) {
    errors.push(
      ...contrastErrors(
        resolver.apply({ theme, scheme }),
        contrastPairs,
        `theme=${theme}, scheme=${scheme}`,
        contrast === 'high' ? 'AAA' : 'AA',
      ),
    )
    checked += contrastPairs.length
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} token error(s)\n`)
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}
console.log(
  `✔ Tokens valid: ${ownerOf.size} tokens, ${checked} contrast checks (WCAG 2.2 AA, AAA in high contrast) across ${modifiers.theme.length} themes × ${schemes.length} schemes`,
)
