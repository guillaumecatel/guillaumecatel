/**
 * Helpers of the Foundations pages: read the resolved tokens of the current
 * theme, mode and contrast, format their values and compute WCAG contrast ratios.
 */
import { resolver } from '@guillaumecatel/design-tokens'
import {
  type ModifierContexts,
  resolverInput,
} from '@guillaumecatel/design-tokens/modifiers'
import {
  type ColorValue,
  contrastRatio,
  linearRgb,
} from '@guillaumecatel/design-tokens/theme'

export interface Token {
  id: string
  $type: string
  $value: unknown
  $description?: string
  aliasOf?: string
}

type Globals = Record<string, string | undefined>

/** Every token of the current theme, mode, contrast and density. */
export function tokensFor(globals: Globals = {}): Token[] {
  const { theme, mode, contrast, density } = globals
  const choices = Object.fromEntries(
    Object.entries({ theme, mode, contrast, density }).filter(
      ([, value]) => value !== undefined,
    ),
  ) as Partial<ModifierContexts>
  const set = resolver.apply(
    resolverInput(choices) as Parameters<typeof resolver.apply>[0],
  ) as unknown as Record<string, Omit<Token, 'id'>>
  return Object.entries(set).map(([id, token]) => ({ id, ...token }))
}

export const byPrefix = (tokens: Token[], prefix: string) =>
  tokens.filter((t) => t.id.startsWith(prefix))

/** `color.surface.default` → `--ds-color-surface-default`. */
export const cssVar = (id: string) => `--ds-${id.replaceAll('.', '-')}`

/** Tailwind theme key of a semantic token (a trailing `default` is dropped). */
export const themeKey = (id: string, strip: string) =>
  id
    .slice(strip.length)
    .split('.')
    .filter((s, i, all) => !(s === 'default' && i === all.length - 1))
    .join('-')

// ---------------------------------------------------------------- values

interface Dimension {
  value: number
  unit: string
}

const isDimension = (v: unknown): v is Dimension =>
  typeof v === 'object' && v !== null && 'unit' in v && 'value' in v

export function formatValue(token: Token): string {
  const v = token.$value
  if (isDimension(v)) {
    return v.unit === 'rem'
      ? `${v.value}rem (${v.value * 16}px)`
      : `${v.value}${v.unit}`
  }
  if (token.$type === 'color') return toHex(v as ColorValue)
  if (Array.isArray(v) && token.$type === 'cubicBezier')
    return `cubic-bezier(${v.join(', ')})`
  if (Array.isArray(v)) return v.join(', ')
  if (typeof v === 'object' && v !== null) return JSON.stringify(v)
  return String(v)
}

// ---------------------------------------------------------------- colors

export function toHex(color: ColorValue): string {
  const encode = (c: number) =>
    Math.round(
      255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055),
    )
      .toString(16)
      .padStart(2, '0')
  const hex = `#${linearRgb(color)
    .map((c) => encode(Math.min(1, Math.max(0, c))))
    .join('')}`
  return color.alpha !== undefined && color.alpha < 1
    ? `${hex} / ${Math.round(color.alpha * 100)}%`
    : hex
}

/** WCAG 2 contrast ratio between two color tokens. */
export const contrast = (a: Token, b: Token): number =>
  contrastRatio(a.$value as ColorValue, b.$value as ColorValue)
