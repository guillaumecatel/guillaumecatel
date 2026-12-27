import { tv } from 'tailwind-variants/lite'

/**
 * One figure and what it measures. It draws no surface: put it in a `Card` or
 * on the page. Each part resolves its own slot, without context, so the parts
 * also work in an Astro page.
 */
export const stat = tv({
  slots: {
    root: 'flex min-w-0 flex-col items-start gap-2xs',
    label: 'text-body-sm text-fg-muted',
    value: 'whitespace-nowrap text-fg-heading tabular-nums',
    unit: 'text-body-md text-fg-muted',
    change:
      'inline-flex items-center gap-2xs text-action-sm tabular-nums [&_svg]:size-icon-xs',
  },
  variants: {
    size: {
      sm: { value: 'text-heading-lg' },
      md: { value: 'text-heading-2xl' },
      lg: { value: 'text-display-lg' },
    },
    /** What the change means: going up is not always good. */
    tone: {
      neutral: { change: 'text-fg-muted' },
      success: { change: 'text-success-fg' },
      danger: { change: 'text-danger-fg' },
    },
  },
  defaultVariants: { size: 'md', tone: 'neutral' },
})
