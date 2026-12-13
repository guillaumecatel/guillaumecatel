/**
 * What a play function expects depends on the variant it runs in (see
 * `vite.config.ts`): the spacing on the theme, the arrows on the direction.
 */

/** Pixels of a spacing token (`space.lg`) around an element: `'16px'`. */
export function spaceOf(element: Element, name: string): string {
  const value = getComputedStyle(element).getPropertyValue(`--ds-space-${name}`)
  const root = getComputedStyle(document.documentElement).fontSize
  return `${Number.parseFloat(value) * Number.parseFloat(root)}px`
}

/** Keys moving toward the end and the start of the reading direction. */
export const arrowsOf = (element: Element) =>
  getComputedStyle(element).direction === 'rtl'
    ? { toEnd: '{ArrowLeft}', toStart: '{ArrowRight}' }
    : { toEnd: '{ArrowRight}', toStart: '{ArrowLeft}' }
