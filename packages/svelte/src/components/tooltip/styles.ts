import { tv } from 'tailwind-variants/lite'

import { trigger } from '../../recipes'

export const styles = tv({
  slots: {
    root: '',
    arrow:
      '[--arrow-size:var(--ds-space-xs)] [--arrow-background:var(--ds-tooltip-bg)]',
    arrowTip: '',
    content: [
      'z-(--ds-z-tooltip) max-w-(--ds-tooltip-max-width) rounded-(--ds-tooltip-radius) bg-(--ds-tooltip-bg) px-(--ds-tooltip-padding-x) py-(--ds-tooltip-padding-y)',
      'text-action-sm text-(--ds-tooltip-fg)',
      'data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out',
    ],
    positioner: '',
    trigger,
  },
  variants: {},
  defaultVariants: {},
})
