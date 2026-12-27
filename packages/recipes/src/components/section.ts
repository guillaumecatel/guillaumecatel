import { tv } from 'tailwind-variants/lite'

/**
 * A section of a page: a header (a title, an optional description and
 * actions at the end of the title) above its content. Each part resolves its
 * own slot, without context, so the parts also work in an Astro page.
 */
export const section = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-md',
    header:
      'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-md gap-y-3xs',
    title: 'col-start-1 text-balance text-fg-heading',
    description: 'col-start-1 text-body-sm text-fg-muted',
    actions: 'col-start-2 row-start-1 flex items-center gap-2xs',
    content: 'min-w-0',
  },
  variants: {
    /**
     * Fills the gutters of the container (`--container-gutter`), its content
     * still aligned with the title: a row that scrolls (a carousel) runs to
     * the edges. A scroller inside spans the gutters with `--bleed-inset`.
     */
    bleed: {
      true: {
        content:
          '-mx-(--container-gutter) px-(--container-gutter) [--bleed-inset:var(--container-gutter)] [--section-fade:var(--container-gutter)]',
      },
    },
    /**
     * Fades the content out at both edges, whatever the background: what
     * scrolls past them disappears. Over the gutter when it bleeds. The
     * mask also covers what overflows the content above and below (the
     * highlight of a carousel's cards), so only the side edges fade.
     */
    fade: {
      true: {
        content: [
          '[mask-image:linear-gradient(to_right,transparent,black_var(--section-fade,var(--ds-section-fade-size)),black_calc(100%-var(--section-fade,var(--ds-section-fade-size))),transparent)]',
          '[mask-clip:no-clip] [mask-repeat:repeat-y]',
        ],
      },
    },
    /** Text style of the title. */
    size: {
      xs: { title: 'text-heading-xs' },
      sm: { title: 'text-heading-sm' },
      md: { title: 'text-heading-md' },
      lg: { title: 'text-heading-lg' },
    },
  },
  defaultVariants: { size: 'lg', bleed: false, fade: false },
})

export type Size = 'xs' | 'sm' | 'md' | 'lg'
