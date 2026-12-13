import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'flex flex-col gap-(--ds-card-gap) rounded-(--ds-card-radius) text-fg',
    header: 'flex flex-col gap-3xs',
    title: 'text-heading-sm text-fg-heading',
    description: 'text-body-sm text-fg-muted',
    body: 'flex flex-col gap-sm text-body-md',
    footer: 'flex items-center justify-end gap-sm',
  },
  variants: {
    variant: {
      outline: {
        root: 'border border-border bg-surface shadow-(--ds-surface-shadow)',
      },
      elevated: {
        root: 'border border-border bg-surface shadow-(--ds-card-shadow)',
      },
      filled: { root: 'bg-surface-sunken' },
    },
    size: {
      sm: { root: 'p-(--ds-card-padding-sm)' },
      md: { root: 'p-(--ds-card-padding-md)' },
      lg: { root: 'p-(--ds-card-padding-lg)' },
    },
  },
  defaultVariants: { variant: 'outline', size: 'md' },
})
