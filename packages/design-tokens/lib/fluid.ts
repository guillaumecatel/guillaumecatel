/**
 * Fluid sizes: a dimension token with the `dev.guillaumecatel.fluid` extension
 * grows with the viewport, from its `min` at `breakpoint.sm` to its own value
 * at `breakpoint.xl`. The titles of a theme use it:
 *
 *   "display": {
 *     "$value": "{font-size.6xl}",
 *     "$extensions": { "dev.guillaumecatel.fluid": { "min": "{font-size.4xl}" } }
 *   }
 *
 * becomes, in the CSS of that theme:
 *
 *   --ds-title-size-display:
 *     clamp(var(--ds-font-size-4xl), calc(0.5rem + 4.375vw), var(--ds-font-size-6xl));
 *
 * The preferred value keeps a `rem` part, so the text still grows with the
 * browser zoom and the text size setting (WCAG 1.4.4).
 */
import type css from '@terrazzo/plugin-css'

export const FLUID_EXTENSION = 'dev.guillaumecatel.fluid'

/** Viewport range of the fluid sizes. */
export const FLUID_RANGE = { from: 'breakpoint.sm', to: 'breakpoint.xl' }

/** The largest font size may be at most this many times the smallest one. */
export const MAX_RATIO = 2.5

type Transform = NonNullable<
  NonNullable<Parameters<typeof css>[0]>['transform']
>
type Token = Parameters<Transform>[0]
type Options = Parameters<Transform>[1]

const round = (value: number) => Number(value.toFixed(4))

/**
 * Preferred value of the `clamp()`: the size goes from `min` at the `from`
 * viewport width to `max` at the `to` width (every length in rem).
 */
export function fluidPreferred(
  min: number,
  max: number,
  from: number,
  to: number,
): string {
  if (!(min > 0 && min < max)) {
    throw new RangeError(`Fluid size: ${min}rem must be below ${max}rem`)
  }
  if (max / min > MAX_RATIO) {
    throw new RangeError(
      `Fluid size: ${max}rem is more than ${MAX_RATIO} times ${min}rem, so 200% zoom could not reach it`,
    )
  }
  if (!(from < to)) {
    throw new RangeError(`Fluid range: ${from}rem must be below ${to}rem`)
  }
  const slope = (max - min) / (to - from)
  return `calc(${round(min - slope * from)}rem + ${round(slope * 100)}vw)`
}

/** Value in rem of a dimension token of the set. */
function rem(options: Options, id: string): number {
  const token = options.tokensSet[id]
  const value = token?.$value as { value?: number; unit?: string } | undefined
  if (token?.$type !== 'dimension' || value?.unit !== 'rem') {
    throw new Error(`Fluid size: ${id} must be a dimension in rem`)
  }
  return value.value ?? 0
}

/** Id of an alias (`{font-size.4xl}` → `font-size.4xl`). */
function aliasId(alias: unknown, owner: string): string {
  const match = typeof alias === 'string' ? /^\{([^{}]+)\}$/.exec(alias) : null
  if (!match?.[1]) {
    throw new Error(
      `${owner}: ${FLUID_EXTENSION}.min must alias a font size, like "{font-size.4xl}"`,
    )
  }
  return match[1]
}

/**
 * `transform` of the CSS plugin: a fluid dimension becomes a `clamp()`. Other
 * tokens keep the default transform.
 */
export function fluidTransform(
  variable: (id: string) => string,
): (token: Token, options: Options) => ReturnType<Transform> {
  return (token, options) => {
    const fluid = token.$extensions?.[FLUID_EXTENSION] as
      | { min?: unknown }
      | undefined
    if (token.$type !== 'dimension' || !fluid) return undefined

    const minId = aliasId(fluid.min, token.id)
    const maxId = token.aliasOf
    if (!maxId) {
      throw new Error(`${token.id}: a fluid size must alias a font size`)
    }
    const preferred = fluidPreferred(
      rem(options, minId),
      rem(options, maxId),
      rem(options, FLUID_RANGE.from),
      rem(options, FLUID_RANGE.to),
    )
    return `clamp(var(${variable(minId)}), ${preferred}, var(${variable(maxId)}))`
  }
}
