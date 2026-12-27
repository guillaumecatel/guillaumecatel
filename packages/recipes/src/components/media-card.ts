import { tv } from 'tailwind-variants/lite'

/**
 * A large visual (a cover, a poster) above a title and a description, with an
 * optional action over the visual. Each part resolves its own slot, without
 * context, so the parts also work in an Astro page.
 */
export const mediaCard = tv({
  slots: {
    root: 'group/media-card relative flex min-w-0 flex-col gap-xs',
    media: 'relative',
    // Over the media, above an overlay link, so it stays clickable. With a
    // mouse, it rises into view when the card is hovered or holds the focus,
    // and stays while it is pressed (a playing card); on touch screens, it
    // is always shown.
    action: [
      'absolute end-sm bottom-sm z-(--ds-z-raised) transition-motion',
      'pointer-fine:not-group-hover/media-card:not-group-focus-within/media-card:not-has-aria-pressed:translate-y-xs',
      'pointer-fine:not-group-hover/media-card:not-group-focus-within/media-card:not-has-aria-pressed:opacity-0',
    ],
    content: 'flex min-w-0 flex-col',
    title: 'truncate text-match-parent text-body-sm text-fg',
    description: 'truncate text-match-parent text-caption text-fg-muted',
  },
  variants: {
    /**
     * Highlights on hover, and while its link has the keyboard focus: give
     * the title an overlay `Link`. The highlight leaves a margin around the
     * card, and a negative margin keeps the card aligned with its
     * neighbours; its corners are the `media-card.radius` token, which the
     * focus ring of the overlay link follows.
     */
    interactive: {
      true: {
        root: [
          '-m-2xs rounded-(--ds-media-card-radius) p-2xs transition-control hover:bg-neutral-subtle has-focus-visible:bg-neutral-subtle active:bg-neutral-subtle-hover',
          '[&_a]:after:rounded-(--ds-media-card-radius)',
        ],
      },
      false: {},
    },
  },
  defaultVariants: { interactive: false },
})
