import { tv } from 'tailwind-variants/lite'

import { label, labelBase } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'relative flex flex-col gap-sm data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:items-center data-[orientation=horizontal]:gap-lg',
    // Ark UI positions the indicator over the checked item; the item control
    // draws the selection, so the indicator stays invisible.
    indicator: 'hidden',
    item: 'inline-flex cursor-pointer items-center gap-(--ds-radio-gap) data-disabled:cursor-not-allowed',
    itemControl: [
      'relative order-first inline-flex shrink-0 items-center justify-center rounded-full border border-control-border bg-control-bg',
      'transition-control target-min',
      'hover:border-control-border-hover',
      'data-focus-visible:focus-ring',
      'data-[state=checked]:border-(--ds-radio-border-checked) data-[state=checked]:bg-(--ds-radio-bg-checked)',
      // The dot: `::after` is the target area (`target-min`).
      'before:block before:size-[40%] before:rounded-full before:bg-transparent data-[state=checked]:before:bg-(--ds-radio-dot-checked)',
      'data-invalid:border-danger-solid',
      'data-disabled:border-control-border data-disabled:bg-control-bg-disabled data-[state=checked]:data-disabled:before:bg-fg-disabled',
    ],
    itemHiddenInput: '',
    // Regular: the options stay under the label of their group.
    itemText: labelBase,
    label: `${label} mb-2xs`,
  },
  variants: {
    size: {
      sm: {
        itemControl: 'size-(--ds-radio-size-sm)',
        itemText: 'text-caption',
      },
      md: {
        itemControl: 'size-(--ds-radio-size-md)',
        itemText: 'text-body-sm',
      },
      lg: {
        itemControl: 'size-(--ds-radio-size-lg)',
        itemText: 'text-body-md',
      },
    },
  },
  defaultVariants: { size: 'md' },
})
