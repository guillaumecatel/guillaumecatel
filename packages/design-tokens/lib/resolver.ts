/**
 * Reads `src/tokens.resolver.json` to know, for every set and modifier, which
 * token IDs it owns. The CSS output relies on it to put each token in the right
 * block, and `scripts/check-tokens.ts` to validate the sources.
 */
import { readFileSync } from 'node:fs'

export const VAR_PREFIX = 'ds'

const SRC = new URL('../src/', import.meta.url)

/** Modifiers of the resolver. The CSS splits `scheme` in a mode and a contrast. */
export type ModifierName = 'theme' | 'density' | 'motion' | 'scheme'

interface Ref {
  $ref: string
}

interface ResolverSource {
  resolutionOrder: Ref[]
  sets: Record<string, { sources: Ref[] }>
  modifiers: Record<
    string,
    { default: string; contexts: Record<string, Ref[]> }
  >
}

export const resolverSource: ResolverSource = JSON.parse(
  readFileSync(new URL('tokens.resolver.json', SRC), 'utf8'),
)

type TokenTree = { [key: string]: TokenTree | unknown }

/** Values declared in a DTCG file, by token ID (aliases are not resolved). */
export function tokenValues(file: string): Map<string, unknown> {
  const tree: TokenTree = JSON.parse(readFileSync(new URL(file, SRC), 'utf8'))
  const values = new Map<string, unknown>()
  const walk = (node: TokenTree, path: string[]) => {
    if ('$value' in node) {
      values.set(path.join('.'), node.$value)
      return
    }
    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith('$') || typeof child !== 'object' || child === null)
        continue
      walk(child as TokenTree, [...path, key])
    }
  }
  walk(tree, [])
  return values
}

/** Lists the token IDs declared in a DTCG file. */
export const tokenIds = (file: string): string[] => [
  ...tokenValues(file).keys(),
]

const idsOf = (refs: Ref[]) => [
  ...new Set(refs.flatMap((ref) => tokenIds(ref.$ref))),
]

/** Contexts of each modifier, default first. */
export const modifiers = Object.fromEntries(
  Object.entries(resolverSource.modifiers).map(([name, modifier]) => [
    name,
    [
      modifier.default,
      ...Object.keys(modifier.contexts).filter((c) => c !== modifier.default),
    ],
  ]),
) as Record<ModifierName, string[]>

export const DEFAULT_INPUT = Object.fromEntries(
  Object.entries(resolverSource.modifiers).map(([name, m]) => [
    name,
    m.default,
  ]),
) as Record<ModifierName, string>

/** Token IDs owned by each set and modifier. */
export const owners = {
  ...Object.fromEntries(
    Object.entries(resolverSource.sets).map(([name, set]) => [
      name,
      idsOf(set.sources),
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(resolverSource.modifiers).map(([name, m]) => [
      name,
      idsOf(Object.values(m.contexts).flat()),
    ]),
  ),
} as Record<'foundation' | 'semantic' | 'components' | ModifierName, string[]>

/** Token IDs of each context of a modifier, to check they all define the same tokens. */
export function contextIds(modifier: string): Record<string, string[]> {
  const m = resolverSource.modifiers[modifier]
  if (!m) return {}
  return Object.fromEntries(
    Object.entries(m.contexts).map(([context, refs]) => [context, idsOf(refs)]),
  )
}

/** Every source file referenced by the resolver. */
export const referencedFiles = [
  ...Object.values(resolverSource.sets).flatMap((s) => s.sources),
  ...Object.values(resolverSource.modifiers).flatMap((m) =>
    Object.values(m.contexts).flat(),
  ),
].map((ref) => ref.$ref)

export interface Scheme {
  /** Context of the `scheme` modifier: `dark`, `dark-high`… */
  name: string
  /** `data-mode`: `light` or `dark`. */
  mode: string
  /** `data-contrast`: `standard`, `high` or `low`. */
  contrast: string
}

export const STANDARD_CONTRAST = 'standard'

/** `dark-high` is the dark mode in high contrast, `dark` its standard contrast. */
export const parseScheme = (name: string): Scheme => {
  const [mode = name, contrast = STANDARD_CONTRAST] = name.split('-')
  return { name, mode, contrast }
}

export const schemes: Scheme[] = modifiers.scheme.map(parseScheme)

/** Modes, then contrasts, default first. */
export const modes = [...new Set(schemes.map((s) => s.mode))]
export const contrasts = [...new Set(schemes.map((s) => s.contrast))]

/**
 * Tokens a scheme changes from the standard contrast of its mode: the only ones
 * its CSS blocks repeat, on top of the complete block of the mode.
 */
export function contrastIds({ name, mode }: Scheme): string[] {
  const valuesOf = (scheme: string) =>
    new Map(
      (resolverSource.modifiers.scheme?.contexts[scheme] ?? []).flatMap(
        (ref) => [...tokenValues(ref.$ref)],
      ),
    )
  const standard = valuesOf(mode)
  return [...valuesOf(name)]
    .filter(
      ([id, value]) =>
        JSON.stringify(value) !== JSON.stringify(standard.get(id)),
    )
    .map(([id]) => id)
}
