import { tv } from 'tailwind-variants/lite'

/**
 * Media object: a thumbnail, a title and a description, and actions. Each
 * part resolves its own slot, without context: the parts also work in an
 * Astro page, where each component renders on its own.
 */
export const styles = tv({
  slots: {
    root: 'relative flex min-w-0 items-center gap-sm text-start',
    media: 'relative flex shrink-0',
    // Over the thumbnail (a play button), on the scrim of the media colors.
    // Shown when `visible`, under a keyboard focus, and always on touch
    // screens, which have no hover.
    mediaOverlay: [
      'absolute inset-0 z-(--ds-z-raised) flex items-center justify-center bg-media-scrim text-media-fg transition-motion',
      'outline-none focus-visible:focus-ring [&_svg]:size-icon-sm',
      '[button&]:cursor-pointer',
    ],
    content: 'flex min-w-0 flex-1 flex-col',
    title: 'truncate text-match-parent text-body-sm text-fg',
    description: 'truncate text-match-parent text-caption text-fg-muted',
    // Above an overlay link, so they stay clickable.
    actions: 'relative z-(--ds-z-raised) flex shrink-0 items-center gap-xs',
  },
  variants: {
    /**
     * Highlights on hover, and while its link has the keyboard focus (with
     * its focus ring); darker while pressed and when `current`. Give the
     * title an overlay `Link`. Its corners are the `item.radius` token;
     * give it a `padding`, so the highlight leaves a margin around the
     * thumbnail.
     */
    interactive: {
      true: {
        root: [
          'rounded-(--ds-item-radius) transition-control',
          // The focus ring of the overlay link follows the row's corners.
          '[&_a]:after:rounded-(--ds-item-radius)',
        ],
      },
      false: {},
    },
    /**
     * The item is the current one (the open page, the playing track): a
     * darker highlight, that stays on hover.
     */
    current: {
      true: {
        root: 'bg-neutral-subtle-hover',
      },
      false: {},
    },
    /** Corners of the overlay: the `shape` of the thumbnail `Image`. */
    shape: {
      square: {},
      rounded: { mediaOverlay: 'rounded-element' },
      circle: { mediaOverlay: 'rounded-full' },
    },
    /** The overlay shows (a hovered row, a playing track). */
    visible: {
      true: {},
      false: {
        mediaOverlay:
          'pointer-fine:not-focus-visible:not-has-focus-visible:opacity-0',
      },
    },
    padding: {
      none: {},
      sm: { root: 'p-3xs' },
      md: { root: 'p-2xs' },
    },
  },
  compoundVariants: [
    // The highlight of an item that is not the current one.
    {
      interactive: true,
      current: false,
      class: {
        root: 'hover:bg-neutral-subtle has-focus-visible:bg-neutral-subtle active:bg-neutral-subtle-hover',
      },
    },
  ],
  defaultVariants: {
    interactive: false,
    current: false,
    padding: 'none',
    shape: 'square',
    visible: false,
  },
})
