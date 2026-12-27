import { tv } from 'tailwind-variants/lite'

/** What the group adds to the parts of `Fieldset`. */
export const checkboxGroupField = tv({
  slots: {
    // Where the helper was: nothing moves when the error takes its place.
    errorText: '-mt-xs',
  },
})
