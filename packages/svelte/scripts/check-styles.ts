/**
 * Guards the "design tokens only" rule of the component styles.
 *
 * For every class used in `src/**\/styles.ts` and `src/recipes`:
 *
 * 1. It must compile against the design system theme. Tailwind silently drops
 *    unknown classes, so a typo or a removed token would otherwise go unnoticed.
 * 2. Arbitrary values must not hard-code colors or lengths (`bg-[#fff]`,
 *    `p-[13px]`): use a token.
 * 3. CSS variables must be existing design tokens (`--ds-*`) or variables set at runtime
 *    by Ark UI (`--reference-width`, `--height`…).
 * 4. Text colors are text tokens, whose contrast is checked.
 * 5. Numeric utilities that bypass the token scales (`opacity-50`, `z-10`,
 *    `duration-300`…) are not allowed.
 *
 * Every family of component tokens must also be read by a style file.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { __unstable__loadDesignSystem } from 'tailwindcss'

import {
  candidates,
  classErrors,
  combinations,
  conflicts,
  unreadFamilies,
} from './lib/style-rules'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SRC = join(ROOT, 'src')

// ---------------------------------------------------------------- classes

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(join(dir, entry.name))
      : entry.name === 'styles.ts' || dir.endsWith('recipes')
        ? [join(dir, entry.name)]
        : [],
  )

// ---------------------------------------------------------------- design system

const tokensPackage = dirname(
  fileURLToPath(
    import.meta.resolve('@guillaumecatel/design-tokens/package.json'),
  ),
)
const tailwindPackage = dirname(
  fileURLToPath(import.meta.resolve('tailwindcss/package.json')),
)

const entry = join(tokensPackage, 'dist/tokens.tailwind.css')
const designSystem = await __unstable__loadDesignSystem(
  readFileSync(entry, 'utf8'),
  {
    base: dirname(entry),
    async loadStylesheet(id, base) {
      const path =
        id === 'tailwindcss'
          ? join(tailwindPackage, 'index.css')
          : id.startsWith('tailwindcss/')
            ? join(tailwindPackage, id.slice('tailwindcss/'.length))
            : resolve(base, id)
      return { path, base: dirname(path), content: readFileSync(path, 'utf8') }
    },
  },
)

/** Every `--ds-*` variable the tokens define. */
const definedVars = new Set(
  readFileSync(join(tokensPackage, 'dist/tokens.css'), 'utf8').match(
    /--ds-[\w-]+(?=\s*:)/g,
  ),
)

// ---------------------------------------------------------------- checks

const errors: string[] = []
let checked = 0

for (const file of walk(SRC)) {
  const where = (line: number) => `${relative(ROOT, file)}:${line}`
  const list = candidates(readFileSync(file, 'utf8'))
  const css = designSystem.candidatesToCss(list.map((c) => c.candidate))

  list.forEach(({ candidate, line }, i) => {
    checked++
    if (!css[i]) {
      errors.push(
        `${where(line)} "${candidate}" does not compile (unknown utility or token)`,
      )
      return
    }
    for (const error of classErrors(candidate, definedVars)) {
      errors.push(`${where(line)} "${candidate}" ${error}`)
    }
  })
}

// ---------------------------------------------------------------- families
// Every family of component tokens (one file in the design tokens) must be
// read by at least one style file: a family nobody reads is dead weight.

/** Folders of `dir`, as paths. */
const foldersIn = (dir: string) =>
  readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(dir, entry.name))

// The modules: the components, and those of the groups (`src/layout/box`).
const GROUPS = ['components', 'layout', 'utilities']
const moduleDirs = foldersIn(SRC).flatMap((dir) =>
  GROUPS.some((group) => dir === join(SRC, group)) ? foldersIn(dir) : [dir],
)

const styleSources = moduleDirs.flatMap((dir) =>
  ['styles.ts', 'index.ts']
    .map((name) => join(dir, name))
    .filter((path) => existsSync(path))
    .map((path) => readFileSync(path, 'utf8')),
)

const families = readdirSync(join(tokensPackage, 'src/components')).map(
  (file) => file.replace('.tokens.json', ''),
)
for (const family of unreadFamilies(families, styleSources)) {
  errors.push(
    `design-tokens/src/components/${family}.tokens.json: no style file reads --ds-${family}-*`,
  )
}

// ---------------------------------------------------------------- conflicts
// `tailwind-variants/lite` does not merge classes: when two classes of a
// resolved slot set the same property in the same state, the winner depends on
// Tailwind's output order, not on the order of the classes. Every combination
// of variants of every recipe is resolved and checked.

type Recipe = ((props?: Record<string, unknown>) => unknown) & {
  variants?: Record<string, Record<string, unknown>>
}

let resolved = 0
const reported = new Set<string>()
for (const file of walk(SRC).filter((f) => f.endsWith('.ts'))) {
  const module = (await import(file)) as Record<string, unknown>
  for (const [name, recipe] of Object.entries(module)) {
    if (typeof recipe !== 'function') continue
    const { variants = {} } = recipe as Recipe
    for (const combo of combinations(variants)) {
      const output = (recipe as Recipe)(combo)
      const classes: Record<string, string> =
        typeof output === 'string'
          ? { base: output }
          : Object.fromEntries(
              Object.entries(output as Record<string, () => string>).map(
                ([slot, fn]) => [slot, fn()],
              ),
            )
      for (const [slot, value] of Object.entries(classes)) {
        resolved++
        const list = [...new Set(value.split(/\s+/).filter(Boolean))]
        const css = designSystem.candidatesToCss(list)
        for (const { first, second, property } of conflicts(list, css)) {
          const id = `${relative(ROOT, file)} ${name}.${slot}: ${first} ↔ ${second}`
          if (!reported.has(id)) {
            reported.add(id)
            errors.push(
              `${id} both set "${property}" (variants ${JSON.stringify(combo)})`,
            )
          }
        }
      }
    }
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} style error(s)\n`)
  for (const error of [...new Set(errors)]) console.error(`  - ${error}`)
  process.exit(1)
}
console.log(
  `✔ ${checked} classes compile and only use design tokens; ${resolved} resolved slots have no conflicting classes`,
)
