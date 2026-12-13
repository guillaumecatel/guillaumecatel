import { tv } from 'tailwind-variants/lite'

/**
 * A message in the page, about its content or an action: an icon, a title, a
 * description and actions. The icon and the title inherit the color of the
 * tone. The parts need no context, so they also work in an Astro page.
 */
export const styles = tv({
  slots: {
    root: 'flex min-w-0 items-start gap-sm rounded-surface border p-(--ds-inset-md) text-body-md',
    indicator: 'inline-flex h-[1lh] shrink-0 items-center [&_svg]:size-icon-md',
    content: 'flex min-w-0 flex-1 flex-col gap-3xs',
    title: 'text-action-lg',
    description: 'text-body-md text-fg',
    actions: 'mt-xs flex flex-wrap items-center gap-xs',
  },
  variants: {
    tone: {
      neutral: {
        root: 'border-neutral-border bg-neutral-subtle text-neutral-fg',
      },
      info: {
        root: 'border-info-border bg-info-subtle text-info-fg',
      },
      success: {
        root: 'border-success-border bg-success-subtle text-success-fg',
      },
      warning: {
        root: 'border-warning-border bg-warning-subtle text-warning-fg',
      },
      danger: {
        root: 'border-danger-border bg-danger-subtle text-danger-fg',
      },
    },
  },
  defaultVariants: { tone: 'neutral' },
})

export type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
