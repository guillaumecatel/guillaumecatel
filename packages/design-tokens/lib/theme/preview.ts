/** Shows a theme without building it: CSS variables and contrast report. */
import { type ContrastPair, contrastPairs } from '../../contrast.config'
import { FLUID_EXTENSION, FLUID_RANGE, fluidPreferred } from '../fluid'
import { type ColorValue, contrastRatio } from './color'
import {
  aliasId,
  resolveTokens,
  type ThemeFiles,
  type Token,
  type TokenTree,
  tokensOf,
} from './tree'

const variable = (id: string) => `--ds-${id.replaceAll('.', '-')}`

interface Dimension {
  value: number
  unit: string
}
interface Shadow {
  color: ColorValue
  offsetX: Dimension
  offsetY: Dimension
  blur: Dimension
  spread: Dimension
}

const dimension = ({ value, unit }: Dimension) => `${value}${unit}`

const color = ({ colorSpace, components, alpha = 1 }: ColorValue) =>
  colorSpace === 'srgb'
    ? `color(srgb ${components.join(' ')} / ${alpha})`
    : `${colorSpace}(${components.join(' ')} / ${alpha})`

const family = (name: string) => (name.includes(' ') ? `"${name}"` : name)

/** CSS of a token value. */
function css({ id, type, value }: Token): string {
  const alias = aliasId(value)
  if (alias) return `var(${variable(alias)})`
  switch (type) {
    case 'color':
      return color(value as ColorValue)
    case 'dimension':
    case 'duration':
      return dimension(value as Dimension)
    case 'fontFamily':
      return (value as string[]).map(family).join(', ')
    case 'cubicBezier':
      return `cubic-bezier(${(value as number[]).join(', ')})`
    case 'shadow':
      return (value as Shadow[])
        .map((layer) =>
          [
            dimension(layer.offsetX),
            dimension(layer.offsetY),
            dimension(layer.blur),
            dimension(layer.spread),
            color(layer.color),
          ].join(' '),
        )
        .join(', ')
    case 'string':
      return String(value)
    default:
      throw new Error(`${id}: no CSS for the type ${type}`)
  }
}

const allTokens = (theme: ThemeFiles) =>
  Object.values(theme).flatMap((tree) => tokensOf(tree))

/**
 * CSS variables that turn the base theme into this one. Set them on a mode root
 * (`data-mode`) that has the `data-theme` of the base: the semantic and the
 * component tokens are declared again there, so they follow.
 */
export function themeVariables(
  base: ThemeFiles,
  theme: ThemeFiles,
  foundation: readonly TokenTree[],
): Record<string, string> {
  const before = new Map(
    allTokens(base).map((token) => [token.id, JSON.stringify(token)]),
  )
  const resolve = resolveTokens(foundation)
  const rem = (id: string) => (resolve(id) as Dimension).value

  return Object.fromEntries(
    allTokens(theme)
      .filter((token) => before.get(token.id) !== JSON.stringify(token))
      .map((token) => {
        const fluid = token.extensions?.[FLUID_EXTENSION] as
          | { min: string }
          | undefined
        const min = aliasId(fluid?.min)
        const max = aliasId(token.value)
        const value =
          min && max
            ? `clamp(var(${variable(min)}), ${fluidPreferred(
                rem(min),
                rem(max),
                rem(FLUID_RANGE.from),
                rem(FLUID_RANGE.to),
              )}, var(${variable(max)}))`
            : css(token)
        return [variable(token.id), value]
      }),
  )
}

export interface ContrastFailure extends ContrastPair {
  /** Scheme the pair fails in: `dark`, `light-high`… */
  scheme: string
  ratio: number
  /** Ratio the pair must reach. */
  expected: number
}

/** Ratio WCAG 2.2 asks for: AAA for the text in high contrast, AA otherwise. */
const expectedRatio = (pair: ContrastPair, scheme: string) =>
  pair.largeText ? 3 : scheme.endsWith('-high') ? 7 : 4.5

/** Contrast pairs a theme fails, in every scheme: the rules of the build. */
export function contrastFailures(
  theme: ThemeFiles,
  foundation: readonly TokenTree[],
  schemes: Record<string, TokenTree>,
): ContrastFailure[] {
  return Object.entries(schemes).flatMap(([scheme, tree]) => {
    const resolve = resolveTokens([
      ...foundation,
      ...Object.values(theme),
      tree,
    ])
    return contrastPairs.flatMap((pair) => {
      const ratio = contrastRatio(
        resolve(pair.foreground) as ColorValue,
        resolve(pair.background) as ColorValue,
      )
      const expected = expectedRatio(pair, scheme)
      return ratio < expected ? [{ ...pair, scheme, ratio, expected }] : []
    })
  })
}

/** CSS colors of a ramp, lightest first. */
export const rampColors = (
  theme: ThemeFiles,
  ramp: 'brand' | 'neutral',
): string[] =>
  allTokens(theme)
    .filter(({ id }) => id.startsWith(`palette.${ramp}.`))
    .map(({ value }) => color(value as ColorValue))

/** Durations of a theme in milliseconds: `fast`, `normal`, `slow`… */
export const durationsOf = (theme: ThemeFiles): Record<string, number> =>
  Object.fromEntries(
    allTokens(theme)
      .filter(({ id }) => id.startsWith('motion.'))
      .map(({ id, value }) => [
        id.replace('motion.', ''),
        (value as Dimension).value,
      ]),
  )
