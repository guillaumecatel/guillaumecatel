import { tv } from 'tailwind-variants/lite'

/**
 * Sticky at the top of what scrolls it (the page, `Shell.Main`), with an offset (`top`, set by the component)
 * that follows the scroll: it scrolls away with the page, and back into view,
 * stuck to the top, as the page scrolls up.
 */
export const headroom = tv({
  base: 'sticky z-(--ds-z-sticky)',
})
