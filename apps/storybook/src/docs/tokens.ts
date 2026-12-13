/**
 * Helpers of the Foundations pages: read the resolved tokens of the current
 * theme, mode and contrast, format their values and compute WCAG contrast ratios.
 */
import { resolver } from '@guillaumecatel/design-tokens'
import {
  type ModifierContexts,
  resolverInput,
} from '@guillaumecatel/design-tokens/modifiers'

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
interface ColorValue {
  colorSpace: string
  components: number[]
  alpha?: number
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

/** OKLCH / sRGB token value → linear sRGB channels. */
function toLinearRgb({
  colorSpace,
  components,
}: ColorValue): [number, number, number] {
  if (colorSpace === 'srgb') {
    return components.map((c) =>
      c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
    ) as [number, number, number]
  }
  // OKLCH → OKLab → LMS → linear sRGB (Björn Ottosson).
  const [L = 0, C = 0, H = 0] = components
  const a = C * Math.cos((H * Math.PI) / 180)
  const b = C * Math.sin((H * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const clamp = (x: number) => Math.min(1, Math.max(0, x))
  return [
    clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ]
}

export function toHex(color: ColorValue): string {
  const encode = (c: number) =>
    Math.round(
      255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055),
    )
      .toString(16)
      .padStart(2, '0')
  const hex = `#${toLinearRgb(color).map(encode).join('')}`
  return color.alpha !== undefined && color.alpha < 1
    ? `${hex} / ${Math.round(color.alpha * 100)}%`
    : hex
}

const luminance = (color: ColorValue) => {
  const [r, g, b] = toLinearRgb(color)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG 2 contrast ratio between two color tokens. */
export function contrast(a: Token, b: Token): number {
  const [l1, l2] = [
    luminance(a.$value as ColorValue),
    luminance(b.$value as ColorValue),
  ]
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}
