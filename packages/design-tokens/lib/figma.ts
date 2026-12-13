/**
 * Figma export of the tokens: pure functions turning resolved DTCG tokens into
 * Figma variables, text styles and effect styles (`figma-format.ts`).
 * `plugins/figma.ts` applies them to every context of the resolver.
 */
import Color from 'colorjs.io'

import type {
  FigmaEffectStyle,
  FigmaRGBA,
  FigmaTextStyle,
  FigmaValue,
  FigmaVariable,
  FigmaVariableType,
} from './figma-format'

export type * from './figma-format'

/** Figma resolves `rem` against this root font size. */
export const ROOT_FONT_SIZE = 16

/** Token shape read by the export (a subset of Terrazzo's normalized token). */
export interface ResolvedToken {
  id: string
  $type: string
  $value: unknown
  $description?: string
  aliasOf?: string
  aliasChain?: string[]
  partialAliasOf?: unknown
}

const VARIABLE_TYPES: Record<string, FigmaVariableType> = {
  color: 'COLOR',
  dimension: 'FLOAT',
  number: 'FLOAT',
  fontWeight: 'FLOAT',
  duration: 'FLOAT',
  fontFamily: 'STRING',
}

/** Figma variable type of a DTCG type, or `undefined` if it has none. */
export const variableType = (type: string): FigmaVariableType | undefined =>
  VARIABLE_TYPES[type]

/**
 * Whether a token is relative to the size of the text (`em`). Figma variables
 * only hold pixels, so it has none: the text styles hold its percentage.
 */
export const isRelative = ({ $type, $value }: ResolvedToken): boolean =>
  $type === 'dimension' && ($value as { unit?: string }).unit === 'em'

/** `{ value: -0.04, unit: 'em' }` → -0.04, times the font size. */
function toEm(value: unknown, id: string): number {
  if (value === undefined) return 0
  const { value: n, unit } = value as { value: number; unit: string }
  if (unit !== 'em') throw new Error(`${id}: letter spacing must be in em`)
  return n
}

/** `color.accent.solid` → `color/accent/solid`. */
export const figmaName = (id: string): string => id.replaceAll('.', '/')

interface ColorValue {
  colorSpace: string
  components: (number | 'none' | null)[]
  alpha?: number
}

/**
 * Converts a DTCG color to sRGB, clipped to the gamut like a browser renders
 * it. Figma stores sRGB channels between 0 and 1.
 */
export function toRGBA(value: unknown): FigmaRGBA {
  const color = value as ColorValue
  const coords = color.components.map((c) =>
    typeof c === 'number' ? c : 0,
  ) as [number, number, number]
  const srgb = new Color(color.colorSpace, coords, color.alpha ?? 1)
    .to('srgb')
    .toGamut({ method: 'clip' })
  const round = (n: number) => Math.round(n * 10_000) / 10_000
  const [r, g, b] = srgb.coords.map((c) => round(c ?? 0))
  return { r: r ?? 0, g: g ?? 0, b: b ?? 0, a: round(srgb.alpha ?? 1) }
}

/** `{ value: 1.5, unit: 'rem' }` → 24 (pixels). */
export function toPixels(value: unknown): number {
  const { value: n, unit } = value as { value: number; unit: string }
  if (unit === 'px') return n
  if (unit === 'rem') return n * ROOT_FONT_SIZE
  throw new Error(`unsupported dimension unit: ${unit}`)
}

/** `{ value: 0.2, unit: 's' }` → 200 (milliseconds). */
export function toMilliseconds(value: unknown): number {
  const { value: n, unit } = value as { value: number; unit: string }
  return unit === 's' ? n * 1000 : n
}

/** First family of a font stack: the one Figma can load. */
export function firstFamily(value: unknown): string {
  const family = Array.isArray(value) ? value[0] : value
  if (typeof family !== 'string') throw new Error('invalid font family')
  return family
}

/** Raw value of a token in Figma's unit. */
export function rawValue(token: ResolvedToken): FigmaValue {
  switch (token.$type) {
    case 'color':
      return { type: 'COLOR', value: toRGBA(token.$value) }
    case 'dimension':
      return { type: 'FLOAT', value: toPixels(token.$value) }
    case 'duration':
      return { type: 'FLOAT', value: toMilliseconds(token.$value) }
    case 'number':
    case 'fontWeight':
      return { type: 'FLOAT', value: Number(token.$value) }
    case 'fontFamily':
      return { type: 'STRING', value: firstFamily(token.$value) }
    default:
      throw new Error(`${token.id}: no Figma variable for ${token.$type}`)
  }
}

/**
 * Value of a token: an alias of the token it references directly (so Figma
 * keeps the same chain as the CSS), or its raw value.
 */
export function figmaValue(
  token: ResolvedToken,
  isVariable: (id: string) => boolean,
): FigmaValue {
  const target = token.aliasChain?.[0]
  if (target && isVariable(target)) return { type: 'ALIAS', id: target }
  return rawValue(token)
}

interface TypographyValue {
  fontFamily: unknown
  fontSize: unknown
  fontWeight: unknown
  lineHeight: unknown
  letterSpacing?: unknown
  textTransform?: string
}

/**
 * Text style of a typography token. Each field is bound to the token it
 * aliases. The font size of a fluid style is its largest size.
 */
export function textStyle(token: ResolvedToken): FigmaTextStyle {
  const value = token.$value as TypographyValue
  const aliases = (token.partialAliasOf ?? {}) as Record<string, string>
  const lineHeight = Number(value.lineHeight)
  if (Number.isNaN(lineHeight)) {
    throw new Error(`${token.id}: the line height must be a number`)
  }
  return {
    id: token.id,
    name: figmaName(token.id.replace(/^typography\./, '')),
    description: token.$description ?? '',
    fontFamily: {
      variable: aliases.fontFamily,
      value: firstFamily(value.fontFamily),
    },
    fontSize: { variable: aliases.fontSize, value: toPixels(value.fontSize) },
    fontWeight: {
      variable: aliases.fontWeight,
      value: Number(value.fontWeight),
    },
    letterSpacing: toEm(value.letterSpacing, token.id),
    lineHeight,
    textCase: value.textTransform === 'uppercase' ? 'UPPER' : 'ORIGINAL',
  }
}

interface ShadowLayerValue {
  color: unknown
  offsetX: unknown
  offsetY: unknown
  blur: unknown
  spread: unknown
  inset?: boolean
}

const layersOf = (token: ResolvedToken): ShadowLayerValue[] =>
  (Array.isArray(token.$value) ? token.$value : [token.$value]) as never

/** ID of the variable holding the color of a shadow layer. */
export const shadowColorId = (id: string, index: number): string =>
  `${id}.layer-${index + 1}.color`

/** Color of a shadow layer: an alias of the token it references, or its value. */
function layerColor(
  token: ResolvedToken,
  index: number,
  isVariable: (id: string) => boolean,
): FigmaValue {
  const aliases = [token.partialAliasOf ?? []].flat() as { color?: unknown }[]
  const target = aliases[index]?.color
  if (typeof target === 'string' && isVariable(target)) {
    return { type: 'ALIAS', id: target }
  }
  return { type: 'COLOR', value: toRGBA(layersOf(token)[index]?.color) }
}

/**
 * Effect style of a shadow token, and the variables of its layer colors, one
 * value per mode: a shadow is darker in the dark mode. A color read from the
 * theme stays an alias, so the shadow follows it. The geometry must be the same
 * in every mode.
 */
export function effectStyle(
  collection: string,
  byMode: Record<string, ResolvedToken>,
  isVariable: (id: string) => boolean = () => false,
): { style: FigmaEffectStyle; variables: FigmaVariable[] } {
  const [first] = Object.values(byMode)
  if (!first) throw new Error('effectStyle: no mode')
  const geometry = (token: ResolvedToken) =>
    JSON.stringify(
      layersOf(token).map(({ color: _, ...rest }) => rest),
      undefined,
      0,
    )
  for (const [mode, token] of Object.entries(byMode)) {
    if (geometry(token) !== geometry(first)) {
      throw new Error(
        `${first.id}: its geometry differs in ${mode}; Figma can only bind the colors`,
      )
    }
  }

  const layers = layersOf(first)
  const variables = layers.map((_, index) => ({
    id: shadowColorId(first.id, index),
    name: figmaName(shadowColorId(first.id, index)),
    collection,
    type: 'COLOR' as const,
    tokenType: 'color',
    description: `Color of layer ${index + 1} of ${first.id}.`,
    values: Object.fromEntries(
      Object.entries(byMode).map(([mode, token]) => [
        mode,
        layerColor(token, index, isVariable),
      ]),
    ),
  }))

  return {
    style: {
      id: first.id,
      name: figmaName(first.id),
      description: first.$description ?? '',
      layers: layers.map((layer, index) => ({
        color: shadowColorId(first.id, index),
        offsetX: toPixels(layer.offsetX),
        offsetY: toPixels(layer.offsetY),
        blur: toPixels(layer.blur),
        spread: toPixels(layer.spread),
        inset: layer.inset ?? false,
      })),
    },
    variables,
  }
}
