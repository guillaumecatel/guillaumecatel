import { tv } from 'tailwind-variants/lite'

import { focusRing } from '../shared'

/** The first link of a page, for the keyboard: hidden until it has the focus. */
export const skipLink = tv({
  base: [
    'not-focus:sr-only fixed start-md top-md z-(--ds-z-tooltip) inline-flex h-(--ds-button-height-md) items-center rounded-(--ds-button-radius) bg-action-solid px-(--ds-button-padding-x-md) text-action-md text-action-on-solid',
    focusRing,
  ],
})
