import { tv } from 'tailwind-variants/lite'

import { bareInput } from '../../recipes'

export { input as styles } from '../../recipes'

/**
 * An input with addons (an icon, a button): the `Group` draws the field box
 * (the `input` recipe, with its size and variant), the input inside it is
 * bare.
 */
export const groupStyles = tv({
  slots: {
    // The box of a field, the cursor of a text field: a click beside the
    // input still feels like one on it.
    group: 'cursor-text',
    input: bareInput,
    addon:
      'inline-flex shrink-0 items-center text-fg-muted [&_svg]:size-icon-sm',
  },
})
