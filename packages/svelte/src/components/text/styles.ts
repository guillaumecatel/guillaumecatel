import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  base: '',
  variants: {
    variant: {
      'body-lg': 'text-body-lg',
      'body-md': 'text-body-md',
      'body-sm': 'text-body-sm',
      'action-lg': 'text-action-lg',
      'action-md': 'text-action-md',
      'action-sm': 'text-action-sm',
      'label-lg': 'text-label-lg',
      'label-md': 'text-label-md',
      'label-sm': 'text-label-sm',
      caption: 'text-caption',
      overline: 'text-overline',
      'code-xl': 'text-code-xl',
      'code-md': 'text-code-md',
      'code-sm': 'text-code-sm',
    },
    tone: {
      default: 'text-fg',
      muted: 'text-fg-muted',
      subtle: 'text-fg-subtle',
      accent: 'text-accent-fg',
      danger: 'text-danger-fg',
      warning: 'text-warning-fg',
      success: 'text-success-fg',
      info: 'text-info-fg',
    },
    /** One line, cut with an ellipsis. */
    truncate: {
      true: 'block min-w-0 truncate text-match-parent',
      false: '',
    },
    /** Digits of equal width, so numbers line up (times, counts, prices). */
    numeric: {
      true: 'tabular-nums',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'body-md',
    tone: 'default',
    truncate: false,
    numeric: false,
  },
})
