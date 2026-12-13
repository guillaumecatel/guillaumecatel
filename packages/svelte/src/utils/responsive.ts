/**
 * Responsive props: a value, or one value per breakpoint, mobile first
 * (`{ base: 'display', md: 'display-lg' }`). Breakpoints are the
 * `breakpoint.*` tokens.
 *
 * Tailwind only generates the classes it finds written out in full in the
 * sources, so a component lists every class of every breakpoint in its
 * `styles.ts` (a `ResponsiveClasses` map) instead of building them.
 */

export const BREAKPOINTS = ['sm', 'md', 'lg', 'xl', '2xl'] as const

export type Breakpoint = (typeof BREAKPOINTS)[number]

/** A value, or one value per breakpoint from the smallest screen up. */
export type Responsive<T extends string | number> =
  | T
  | ({ base?: T } & { [B in Breakpoint]?: T })

/** One class per breakpoint. */
export type ResponsiveVariable = Record<'base' | Breakpoint, string>

/** The class of each value, at the base and at each breakpoint. */
export type ResponsiveClasses<T extends string> = Record<
  'base' | Breakpoint,
  Record<T, string>
>

const valuesOf = <T extends string | number>(
  value: Responsive<T> | undefined,
): Partial<Record<'base' | Breakpoint, T>> =>
  typeof value === 'object' ? value : value === undefined ? {} : { base: value }

/**
 * Classes of a responsive value. `fallback` stands for the base value when the
 * value is missing or has no `base`.
 */
export function responsive<T extends string>(
  value: Responsive<T> | undefined,
  classes: ResponsiveClasses<T>,
  fallback?: T,
): string {
  const values = valuesOf(value)
  const base = values.base ?? fallback
  return [
    base === undefined ? undefined : classes.base[base],
    ...BREAKPOINTS.map((breakpoint) => {
      const at = values[breakpoint]
      return at === undefined ? undefined : classes[breakpoint][at]
    }),
  ]
    .filter(Boolean)
    .join(' ')
}

/**
 * A responsive value carried by CSS variables, for props that set a single
 * CSS property (`gap`, `padding`…): one fixed class per breakpoint reads
 * `--name`, `--name-md`…, and the component sets the variables inline. The
 * classes (`gap-(--layout-gap)`, `md:gap-(--layout-gap-md)`…) are listed in
 * full in a `ResponsiveVariable` map, so Tailwind generates them.
 */
export function responsiveVariable<T extends string | number>(
  value: Responsive<T> | undefined,
  variable: string,
  classes: ResponsiveVariable,
  css: (value: T) => string,
): { classes: string[]; style: string[] } {
  const result: { classes: string[]; style: string[] } = {
    classes: [],
    style: [],
  }
  const values = valuesOf(value)
  for (const at of ['base', ...BREAKPOINTS] as const) {
    const current = values[at]
    if (current === undefined) continue
    result.classes.push(classes[at])
    result.style.push(
      `${at === 'base' ? variable : `${variable}-${at}`}: ${css(current)}`,
    )
  }
  return result
}

/** Merges the classes and inline variables of several responsive values. */
export function mergeVariables(
  ...parts: { classes: string[]; style: string[] }[]
): { classes: string; style: string | undefined } {
  const style = parts.flatMap((part) => part.style)
  return {
    classes: parts.flatMap((part) => part.classes).join(' '),
    style: style.length ? style.join('; ') : undefined,
  }
}

/**
 * Values of a side (an axis of padding…) at every breakpoint where they change:
 * the side's own value when it has one at or below the breakpoint (mobile
 * first), the general value otherwise. `side` wins over `general` at every
 * breakpoint, whatever the breakpoints they were set at.
 */
export function overrideAxis<T extends string | number>(
  general: Responsive<T> | undefined,
  side: Responsive<T> | undefined,
): Responsive<T> | undefined {
  if (general === undefined) return side
  if (side === undefined) return general
  const generalValues = valuesOf(general)
  const sideValues = valuesOf(side)
  const result: Partial<Record<'base' | Breakpoint, T>> = {}
  let previous: T | undefined
  let generalCurrent: T | undefined
  let sideCurrent: T | undefined
  for (const at of ['base', ...BREAKPOINTS] as const) {
    generalCurrent = generalValues[at] ?? generalCurrent
    sideCurrent = sideValues[at] ?? sideCurrent
    const value = sideCurrent ?? generalCurrent
    if (value !== undefined && value !== previous) result[at] = value
    previous = value
  }
  return result
}
