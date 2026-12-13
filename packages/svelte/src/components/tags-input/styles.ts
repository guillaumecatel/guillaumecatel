import { tv } from 'tailwind-variants/lite'

import { bareInput, input, inputAddon, label } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col gap-(--ds-field-gap)',
    clearTrigger: `${inputAddon} ms-auto px-xs text-action-sm`,
    control: '',
    hiddenInput: '',
    input: `${bareInput} basis-1/4`,
    item: 'inline-flex',
    itemDeleteTrigger:
      'inline-flex cursor-pointer items-center justify-center rounded-full text-fg-muted outline-none hover:text-fg focus-visible:focus-ring [&_svg]:size-icon-xs',
    itemInput: `${bareInput} min-w-0`,
    itemPreview: [
      'inline-flex items-center gap-3xs rounded-(--ds-tags-input-tag-radius) bg-(--ds-tags-input-tag-bg) px-(--ds-tags-input-tag-padding-x) text-action-sm text-fg',
      'outline-none data-highlighted:bg-(--ds-tags-input-tag-bg-highlighted) data-highlighted:focus-ring',
    ],
    itemText: 'truncate',
    label,
  },
  variants: {
    size: {
      sm: {
        control: input({ size: 'sm', height: 'auto' }),
        itemPreview: 'h-(--ds-tags-input-tag-height-sm)',
      },
      md: {
        control: input({ size: 'md', height: 'auto' }),
        itemPreview: 'h-(--ds-tags-input-tag-height-md)',
      },
      lg: {
        control: input({ size: 'lg', height: 'auto' }),
        itemPreview: 'h-(--ds-tags-input-tag-height-lg)',
      },
    },
  },
  defaultVariants: { size: 'md' },
})
