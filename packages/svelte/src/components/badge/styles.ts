import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  base: 'inline-flex w-fit shrink-0 items-center gap-(--ds-badge-gap) whitespace-nowrap rounded-(--ds-badge-radius) border [&_svg]:size-icon-xs',
  variants: {
    variant: {
      solid: 'border-transparent',
      subtle: 'border-transparent',
      outline: 'bg-transparent',
    },
    tone: {
      accent: '',
      neutral: '',
      danger: '',
      warning: '',
      success: '',
      info: '',
    },
    size: {
      sm: 'h-(--ds-badge-height-sm) px-(--ds-badge-padding-x-sm) text-label-sm',
      md: 'h-(--ds-badge-height-md) px-(--ds-badge-padding-x-md) text-label-md',
    },
  },
  compoundVariants: [
    {
      variant: 'solid',
      tone: 'accent',
      class: 'bg-accent-solid text-accent-on-solid',
    },
    {
      variant: 'solid',
      tone: 'neutral',
      class: 'bg-neutral-solid text-neutral-on-solid',
    },
    {
      variant: 'solid',
      tone: 'danger',
      class: 'bg-danger-solid text-danger-on-solid',
    },
    {
      variant: 'solid',
      tone: 'warning',
      class: 'bg-warning-solid text-warning-on-solid',
    },
    {
      variant: 'solid',
      tone: 'success',
      class: 'bg-success-solid text-success-on-solid',
    },
    {
      variant: 'solid',
      tone: 'info',
      class: 'bg-info-solid text-info-on-solid',
    },

    {
      variant: 'subtle',
      tone: 'accent',
      class: 'bg-accent-subtle text-accent-fg',
    },
    {
      variant: 'subtle',
      tone: 'neutral',
      class: 'bg-neutral-subtle text-neutral-fg',
    },
    {
      variant: 'subtle',
      tone: 'danger',
      class: 'bg-danger-subtle text-danger-fg',
    },
    {
      variant: 'subtle',
      tone: 'warning',
      class: 'bg-warning-subtle text-warning-fg',
    },
    {
      variant: 'subtle',
      tone: 'success',
      class: 'bg-success-subtle text-success-fg',
    },
    { variant: 'subtle', tone: 'info', class: 'bg-info-subtle text-info-fg' },

    {
      variant: 'outline',
      tone: 'accent',
      class: 'border-accent-border text-accent-fg',
    },
    {
      variant: 'outline',
      tone: 'neutral',
      class: 'border-neutral-border text-neutral-fg',
    },
    {
      variant: 'outline',
      tone: 'danger',
      class: 'border-danger-border text-danger-fg',
    },
    {
      variant: 'outline',
      tone: 'warning',
      class: 'border-warning-border text-warning-fg',
    },
    {
      variant: 'outline',
      tone: 'success',
      class: 'border-success-border text-success-fg',
    },
    {
      variant: 'outline',
      tone: 'info',
      class: 'border-info-border text-info-fg',
    },
  ],
  defaultVariants: { variant: 'subtle', tone: 'neutral', size: 'md' },
})
