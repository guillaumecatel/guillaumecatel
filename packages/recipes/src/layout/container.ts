import { tv } from 'tailwind-variants/lite'

export const container = tv({
  base: 'mx-auto w-full min-w-0',
  variants: {
    /** Widest the content gets; `none` follows the page. */
    width: {
      none: '',
      prose: 'max-w-layout-prose',
      lg: 'max-w-(--ds-breakpoint-lg)',
      xl: 'max-w-(--ds-breakpoint-xl)',
      '2xl': 'max-w-(--ds-breakpoint-2xl)',
    },
    /**
     * Page gutters: the side spacing grows with the screen. Its width is
     * `--container-gutter`, which content that bleeds into it reads
     * (`Section.Content bleed`).
     */
    gutter: {
      true: '[--container-gutter:var(--ds-space-lg)] md:[--container-gutter:var(--ds-space-2xl)] px-(--container-gutter)',
      false: '',
    },
  },
  defaultVariants: { width: 'none', gutter: true },
})
