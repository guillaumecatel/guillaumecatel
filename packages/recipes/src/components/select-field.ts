import { tv } from 'tailwind-variants/lite'

/** What a select assembled with its label adds to the parts of `Select`. */
export const selectField = tv({
  slots: {
    root: '',
    label: '',
  },
  variants: {
    /** As wide as its value, not as its container: a filter in a toolbar. */
    fit: {
      true: { root: 'max-w-fit' },
      false: {},
    },
    labelHidden: {
      true: { label: 'sr-only' },
      false: {},
    },
  },
  defaultVariants: { fit: false, labelHidden: false },
})
