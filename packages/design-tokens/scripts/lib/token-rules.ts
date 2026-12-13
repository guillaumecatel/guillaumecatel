/**
 * Rules of `check-tokens.ts`, as pure functions so they can be tested without
 * the resolver or a build.
 */
import Color from 'colorjs.io'

import type { ContrastPair } from '../../contrast.config'

/** Sources the resolver does not reference. */
export function unreferenced(
  files: readonly string[],
  referenced: readonly string[],
): string[] {
  return files
    .filter((file) => !referenced.includes(file))
    .map((file) => `${file} is not referenced by tokens.resolver.json`)
}

/**
 * Tokens declared by more than one set or modifier: modifiers must be
 * orthogonal. Also returns the owner of every token.
 */
export function ownership(owners: Record<string, readonly string[]>): {
  errors: string[]
  ownerOf: Map<string, string>
} {
  const errors: string[] = []
  const ownerOf = new Map<string, string>()
  for (const [owner, ids] of Object.entries(owners)) {
    for (const id of ids) {
      const previous = ownerOf.get(id)
      if (previous) {
        errors.push(`${id} is declared by both "${previous}" and "${owner}"`)
      }
      ownerOf.set(id, owner)
    }
  }
  return { errors, ownerOf }
}

/** Contexts of a modifier missing tokens that another context defines. */
export function incompleteContexts(
  modifier: string,
  contexts: Record<string, readonly string[]>,
): string[] {
  const entries = Object.entries(contexts)
  const all = new Set(entries.flatMap(([, ids]) => ids))
  return entries.flatMap(([context, ids]) => {
    const missing = [...all].filter((id) => !ids.includes(id))
    return missing.length
      ? [`${modifier}/${context} is missing ${missing.join(', ')}`]
      : []
  })
}

type Node = { [key: string]: Node | unknown }

/** Types whose values change with the theme: they must alias a token. */
const THEMED_TYPES = new Set(['color', 'shadow', 'border', 'gradient'])

/** A step of the theme's radius scale, or a literal: not a role. */
const isRawRadius = (value: unknown) =>
  typeof value !== 'string' || /^\{radius\.(?!full\})/.test(value)

/**
 * Component tokens alias semantic tokens, so themes keep working. Values
 * specific to the component (a switch track width…) may be literals,
 * documented by `$description`; themed types never are. Corners alias a role:
 * `control.radius`, `surface.radius`, `element.radius`, `element.radius-sm` or
 * `radius.full`.
 */
export function componentTokenErrors(file: string, tree: Node): string[] {
  const errors: string[] = []
  const visit = (node: Node, path: string[], inheritedType?: string) => {
    const type = (node.$type as string | undefined) ?? inheritedType
    if ('$value' in node) {
      const value = node.$value
      const id = path.join('.')
      const isAlias = typeof value === 'string' && /^\{[^}]+\}$/.test(value)
      if (isAlias && value.startsWith('{palette.')) {
        errors.push(
          `${file}: ${id} aliases the primitive ${value}; use a semantic token`,
        )
      } else if (/(^|-)radius$/.test(path.at(-1) ?? '') && isRawRadius(value)) {
        errors.push(
          `${file}: ${id} must alias the role of its corners (control, surface, element or radius.full)`,
        )
      } else if (!isAlias && type && THEMED_TYPES.has(type)) {
        errors.push(
          `${file}: ${id} is a ${type}: it must alias a semantic token`,
        )
      } else if (!isAlias && !node.$description) {
        errors.push(
          `${file}: ${id} is a literal value: alias a semantic token or add a $description`,
        )
      }
      return
    }
    for (const [key, child] of Object.entries(node)) {
      if (!key.startsWith('$') && typeof child === 'object' && child !== null) {
        visit(child as Node, [...path, key], type)
      }
    }
  }
  visit(tree, [])
  return errors
}

export interface ColorValue {
  colorSpace: string
  components: (number | 'none')[]
  alpha?: number
}

export type TokenSet = Record<string, { $type: string; $value: unknown }>

const toColor = (value: ColorValue) =>
  new Color(
    value.colorSpace,
    value.components.map((c) => (c === 'none' ? 0 : c)) as [
      number,
      number,
      number,
    ],
    value.alpha ?? 1,
  )

export type ContrastLevel = 'AA' | 'AAA'

/**
 * WCAG 2.2 threshold of a pair: 3:1 for large text and UI, else 4.5:1, or 7:1
 * at level AAA (which sets nothing more for UI).
 */
export const threshold = (pair: ContrastPair, level: ContrastLevel = 'AA') =>
  pair.largeText ? 3 : level === 'AAA' ? 7 : 4.5

/** WCAG 2 contrast ratio of two DTCG color values. */
export const contrast = (foreground: ColorValue, background: ColorValue) =>
  toColor(foreground).contrast(toColor(background), 'WCAG21')

/** Pairs of a resolved token set failing a level of WCAG 2.2. */
export function contrastErrors(
  tokens: TokenSet,
  pairs: readonly ContrastPair[],
  context: string,
  level: ContrastLevel = 'AA',
): string[] {
  const errors: string[] = []
  for (const pair of pairs) {
    const fg = tokens[pair.foreground]
    const bg = tokens[pair.background]
    if (!fg || !bg) {
      errors.push(
        `contrast: unknown token ${!fg ? pair.foreground : pair.background}`,
      )
      continue
    }
    const ratio = contrast(fg.$value as ColorValue, bg.$value as ColorValue)
    if (ratio < threshold(pair, level)) {
      errors.push(
        `contrast [${context}] ${pair.foreground} on ${pair.background}: ` +
          `${ratio.toFixed(2)}:1, expected ${threshold(pair, level)}:1`,
      )
    }
  }
  return errors
}
