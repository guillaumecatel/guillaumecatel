/**
 * Classes of the responsive props of the layout components: one class per
 * breakpoint, reading the CSS variable the component sets inline (see
 * `responsiveVariable` in `src/utils/responsive.ts`). Listed in full so that
 * Tailwind generates them.
 */
import type { ResponsiveVariable } from '../utils/responsive'

export const gap: ResponsiveVariable = {
  base: 'gap-(--layout-gap)',
  sm: 'sm:gap-(--layout-gap-sm)',
  md: 'md:gap-(--layout-gap-md)',
  lg: 'lg:gap-(--layout-gap-lg)',
  xl: 'xl:gap-(--layout-gap-xl)',
  '2xl': '2xl:gap-(--layout-gap-2xl)',
}

export const paddingX: ResponsiveVariable = {
  base: 'px-(--layout-padding-x)',
  sm: 'sm:px-(--layout-padding-x-sm)',
  md: 'md:px-(--layout-padding-x-md)',
  lg: 'lg:px-(--layout-padding-x-lg)',
  xl: 'xl:px-(--layout-padding-x-xl)',
  '2xl': '2xl:px-(--layout-padding-x-2xl)',
}

export const paddingY: ResponsiveVariable = {
  base: 'py-(--layout-padding-y)',
  sm: 'sm:py-(--layout-padding-y-sm)',
  md: 'md:py-(--layout-padding-y-md)',
  lg: 'lg:py-(--layout-padding-y-lg)',
  xl: 'xl:py-(--layout-padding-y-xl)',
  '2xl': '2xl:py-(--layout-padding-y-2xl)',
}

export const align: ResponsiveVariable = {
  base: '[align-items:var(--layout-align)]',
  sm: 'sm:[align-items:var(--layout-align-sm)]',
  md: 'md:[align-items:var(--layout-align-md)]',
  lg: 'lg:[align-items:var(--layout-align-lg)]',
  xl: 'xl:[align-items:var(--layout-align-xl)]',
  '2xl': '2xl:[align-items:var(--layout-align-2xl)]',
}

export const justify: ResponsiveVariable = {
  base: '[justify-content:var(--layout-justify)]',
  sm: 'sm:[justify-content:var(--layout-justify-sm)]',
  md: 'md:[justify-content:var(--layout-justify-md)]',
  lg: 'lg:[justify-content:var(--layout-justify-lg)]',
  xl: 'xl:[justify-content:var(--layout-justify-xl)]',
  '2xl': '2xl:[justify-content:var(--layout-justify-2xl)]',
}

export const direction: ResponsiveVariable = {
  base: '[flex-direction:var(--layout-direction)]',
  sm: 'sm:[flex-direction:var(--layout-direction-sm)]',
  md: 'md:[flex-direction:var(--layout-direction-md)]',
  lg: 'lg:[flex-direction:var(--layout-direction-lg)]',
  xl: 'xl:[flex-direction:var(--layout-direction-xl)]',
  '2xl': '2xl:[flex-direction:var(--layout-direction-2xl)]',
}

export const columns: ResponsiveVariable = {
  base: 'grid-cols-(--layout-columns)',
  sm: 'sm:grid-cols-(--layout-columns-sm)',
  md: 'md:grid-cols-(--layout-columns-md)',
  lg: 'lg:grid-cols-(--layout-columns-lg)',
  xl: 'xl:grid-cols-(--layout-columns-xl)',
  '2xl': '2xl:grid-cols-(--layout-columns-2xl)',
}
