/**
 * Values of the layout components (`box`, `stack`, `inline`, `grid`,
 * `container`, `show`) and the CSS they set. Their classes live in
 * `src/recipes/layout.ts`, checked by the style check.
 */
import type { Breakpoint, Responsive } from './responsive'

export type { Breakpoint, Responsive }

/** The `space.*` tokens. */
export type Space =
  | 'none'
  | '3xs'
  | '2xs'
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | '4xl'
  | '5xl'
  | '6xl'
  | '7xl'

export type Align = 'start' | 'center' | 'end' | 'stretch' | 'baseline'

export type Justify = 'start' | 'center' | 'end' | 'between'

export type Direction = 'row' | 'column'

/** Number of equal columns of a grid. */
export type Columns = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

/** Sectioning and grouping elements a layout component can render. */
export type LayoutElement =
  | 'div'
  | 'section'
  | 'article'
  | 'aside'
  | 'header'
  | 'footer'
  | 'main'
  | 'nav'
  | 'search'
  | 'ul'
  | 'ol'
  | 'li'
  | 'figure'
  | 'form'
  | 'fieldset'

export const space = (value: Space) => `var(--ds-space-${value})`

export const align = (value: Align) => value

export const justify = (value: Justify) =>
  value === 'between' ? 'space-between' : value

export const direction = (value: Direction) => value

export const columns = (value: Columns) => `repeat(${value}, minmax(0, 1fr))`

/** As many columns as fit, none narrower than `width` (or the grid). */
export const autoColumns = (width: Space) =>
  `repeat(auto-fill, minmax(min(${space(width)}, 100%), 1fr))`

/** Joins the inline style of a component with the user's. */
export const joinStyle = (
  ...styles: (string | null | undefined)[]
): string | undefined => styles.filter(Boolean).join('; ') || undefined
