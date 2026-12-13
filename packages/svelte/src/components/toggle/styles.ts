import { tv } from 'tailwind-variants/lite'

import { disabled, focusRing } from '../../recipes'

/** Toggle buttons share the geometry of a ghost button, plus a pressed state. */
export const toggleItem = tv({
  base: [
    'relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2xs whitespace-nowrap',
    'rounded-(--ds-toggle-radius) bg-transparent text-fg-muted transition-control target-min',
    'hover:bg-neutral-subtle hover:text-fg',
    focusRing,
    disabled,
    'data-[state=on]:bg-(--ds-toggle-bg-pressed) data-[state=on]:text-(--ds-toggle-fg-pressed) data-[state=on]:hover:bg-(--ds-toggle-bg-pressed)',
  ],
  variants: {
    size: {
      sm: 'h-(--ds-toggle-height-sm) min-w-(--ds-toggle-height-sm) px-(--ds-toggle-padding-x-sm) text-action-sm [&_svg]:size-icon-sm',
      md: 'h-(--ds-toggle-height-md) min-w-(--ds-toggle-height-md) px-(--ds-toggle-padding-x-md) text-action-md [&_svg]:size-icon-sm',
      lg: 'h-(--ds-toggle-height-lg) min-w-(--ds-toggle-height-lg) px-(--ds-toggle-padding-x-lg) text-action-lg [&_svg]:size-icon-md',
    },
  },
  defaultVariants: { size: 'md' },
})

export const styles = tv({
  slots: {
    root: '',
    indicator: 'inline-flex items-center [&_svg]:size-icon-sm',
  },
  variants: {
    size: {
      sm: { root: toggleItem({ size: 'sm' }) },
      md: { root: toggleItem({ size: 'md' }) },
      lg: { root: toggleItem({ size: 'lg' }) },
    },
  },
  defaultVariants: { size: 'md' },
})
