import { tv } from 'tailwind-variants/lite'

import type { Size } from '../../lib/heading'
import type { ResponsiveClasses } from '../../lib/responsive'

export const heading = tv({ base: 'text-fg-heading text-balance' })

/** Text style of each size, at each breakpoint (listed in full for Tailwind). */
export const sizes: ResponsiveClasses<Size> = {
  base: {
    'display-xl': 'text-display-xl',
    'display-lg': 'text-display-lg',
    display: 'text-display',
    '2xl': 'text-heading-2xl',
    xl: 'text-heading-xl',
    lg: 'text-heading-lg',
    md: 'text-heading-md',
    sm: 'text-heading-sm',
    xs: 'text-heading-xs',
  },
  sm: {
    'display-xl': 'sm:text-display-xl',
    'display-lg': 'sm:text-display-lg',
    display: 'sm:text-display',
    '2xl': 'sm:text-heading-2xl',
    xl: 'sm:text-heading-xl',
    lg: 'sm:text-heading-lg',
    md: 'sm:text-heading-md',
    sm: 'sm:text-heading-sm',
    xs: 'sm:text-heading-xs',
  },
  md: {
    'display-xl': 'md:text-display-xl',
    'display-lg': 'md:text-display-lg',
    display: 'md:text-display',
    '2xl': 'md:text-heading-2xl',
    xl: 'md:text-heading-xl',
    lg: 'md:text-heading-lg',
    md: 'md:text-heading-md',
    sm: 'md:text-heading-sm',
    xs: 'md:text-heading-xs',
  },
  lg: {
    'display-xl': 'lg:text-display-xl',
    'display-lg': 'lg:text-display-lg',
    display: 'lg:text-display',
    '2xl': 'lg:text-heading-2xl',
    xl: 'lg:text-heading-xl',
    lg: 'lg:text-heading-lg',
    md: 'lg:text-heading-md',
    sm: 'lg:text-heading-sm',
    xs: 'lg:text-heading-xs',
  },
  xl: {
    'display-xl': 'xl:text-display-xl',
    'display-lg': 'xl:text-display-lg',
    display: 'xl:text-display',
    '2xl': 'xl:text-heading-2xl',
    xl: 'xl:text-heading-xl',
    lg: 'xl:text-heading-lg',
    md: 'xl:text-heading-md',
    sm: 'xl:text-heading-sm',
    xs: 'xl:text-heading-xs',
  },
  '2xl': {
    'display-xl': '2xl:text-display-xl',
    'display-lg': '2xl:text-display-lg',
    display: '2xl:text-display',
    '2xl': '2xl:text-heading-2xl',
    xl: '2xl:text-heading-xl',
    lg: '2xl:text-heading-lg',
    md: '2xl:text-heading-md',
    sm: '2xl:text-heading-sm',
    xs: '2xl:text-heading-xs',
  },
}
