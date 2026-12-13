import { tv } from 'tailwind-variants/lite'

import type { Breakpoint } from '../../utils/responsive'

/**
 * The wrapper renders no box of its own (`display: contents`): its children
 * lay out as if it were not there. Hidden, it is removed from the page and
 * from the accessibility tree.
 */
export const styles = tv({
  base: '',
  variants: {
    visible: {
      true: 'contents',
      false: 'hidden',
    },
  },
})

/** Shown from this breakpoint up. */
export const above: Record<Breakpoint, string> = {
  sm: 'sm:contents',
  md: 'md:contents',
  lg: 'lg:contents',
  xl: 'xl:contents',
  '2xl': '2xl:contents',
}

/** Hidden from this breakpoint up. */
export const below: Record<Breakpoint, string> = {
  sm: 'sm:hidden',
  md: 'md:hidden',
  lg: 'lg:hidden',
  xl: 'xl:hidden',
  '2xl': '2xl:hidden',
}
