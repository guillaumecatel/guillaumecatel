import { tv, type VariantProps } from 'tailwind-variants/lite'

/**
 * An audio or video player: the media, its captions and its controls. The
 * root is a container: below `sm` (24rem) the volume bar and the skip, speed
 * and picture-in-picture buttons hide, so the others hold on one row; the
 * keyboard shortcuts still reach them.
 */
export const mediaPlayer = tv({
  slots: {
    root: [
      'group/media-player @container relative flex min-w-0 flex-col',
      // Full screen (`data-fullscreen`): the player fills the screen, the
      // video takes the rest.
      'data-fullscreen:size-full data-fullscreen:bg-(--ds-media-player-media-bg)',
    ],
    viewport: [
      'relative flex min-h-0 items-center justify-center overflow-hidden bg-(--ds-media-player-media-bg)',
      'group-data-fullscreen/media-player:flex-1',
      'group-data-idle/media-player:cursor-none',
    ],
    media: 'block max-h-full w-full object-contain',
    captions: [
      'pointer-events-none absolute inset-x-0 flex flex-col items-center gap-3xs px-(--ds-media-player-padding) text-center',
      // Over the `overlay` controls while they show (their height, measured).
      'bottom-(--ds-media-player-gap) mb-(--media-player-controls-height) transition-layout',
    ],
    cue: [
      'rounded-(--ds-media-player-captions-radius) bg-(--ds-media-player-captions-bg) px-(--ds-media-player-captions-padding-x) py-(--ds-media-player-captions-padding-y)',
      'text-body-lg text-(--ds-media-player-captions-fg) box-decoration-clone',
    ],
    header: 'flex min-w-0 items-center gap-sm',
    artwork:
      'shrink-0 overflow-hidden rounded-(--ds-media-player-artwork-radius) bg-(--ds-media-player-media-bg) object-cover',
    info: 'flex min-w-0 flex-col',
    title: 'truncate text-match-parent',
    description: 'truncate text-match-parent',
    controls: 'flex items-center gap-(--ds-media-player-gap) transition-motion',
    spacer: 'flex-1',
    trigger: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control transition-control',
      'outline-none focus-visible:focus-ring disabled:cursor-not-allowed disabled:opacity-(--ds-opacity-disabled)',
      'aria-pressed:after:absolute aria-pressed:after:inset-x-1/4 aria-pressed:after:bottom-3xs aria-pressed:after:h-(--ds-border-width-md) aria-pressed:after:rounded-full aria-pressed:after:bg-current',
    ],
    rate: 'tabular-nums text-label-sm',
    slider: [
      'group/slider relative flex h-(--ds-size-target-min) min-w-0 shrink-0 cursor-pointer touch-none items-center',
      'outline-none aria-disabled:cursor-not-allowed aria-disabled:opacity-(--ds-opacity-disabled)',
    ],
    track: 'relative w-full overflow-hidden rounded-full',
    buffered: 'absolute inset-y-0',
    range: 'absolute inset-y-0 start-0',
    thumb: [
      'absolute top-1/2 -translate-1/2 rounded-full rtl:translate-x-1/2 transition-control',
      'scale-0 group-hover/slider:scale-100 group-focus-visible/slider:scale-100 group-data-dragging/slider:scale-100',
      'group-focus-visible/slider:focus-ring',
    ],
    seek: '',
    volume: 'w-(--ds-media-player-volume-width) @max-sm:hidden',
    time: 'shrink-0 text-label-sm tabular-nums',
  },
  variants: {
    /**
     * `contained`: a card, the controls under the media. `overlay`: the
     * controls over the video, on a scrim, hidden after a moment of
     * inactivity while it plays. `minimal`: no surface, one row of controls
     * (inline audio, a podcast).
     */
    variant: {
      contained: {
        root: 'overflow-hidden rounded-(--ds-media-player-radius) border border-(--ds-media-player-contained-border) bg-(--ds-media-player-contained-bg) text-(--ds-media-player-control-fg) data-fullscreen:rounded-none data-fullscreen:border-0',
        controls: 'flex-wrap p-(--ds-media-player-padding)',
        header: 'px-(--ds-media-player-padding) pt-(--ds-media-player-padding)',
      },
      overlay: {
        // The focus ring turns to the media color, visible over any video.
        root: 'overflow-hidden rounded-(--ds-media-player-radius) text-(--ds-media-player-overlay-fg) [--ds-color-focus-ring:var(--ds-media-player-overlay-fg)] data-fullscreen:rounded-none',
        controls: [
          'absolute inset-x-0 bottom-0 flex-wrap bg-linear-to-t from-(--ds-media-player-overlay-scrim) to-transparent px-(--ds-media-player-padding) pt-2xl pb-(--ds-media-player-padding)',
          'group-data-idle/media-player:pointer-events-none group-data-idle/media-player:translate-y-1/4 group-data-idle/media-player:opacity-0',
        ],
        header: [
          'absolute inset-x-0 top-0 z-(--ds-z-raised) bg-linear-to-b from-(--ds-media-player-overlay-scrim) to-transparent p-(--ds-media-player-padding) pb-2xl transition-motion',
          'group-data-idle/media-player:pointer-events-none group-data-idle/media-player:opacity-0',
        ],
      },
      minimal: {
        root: 'text-(--ds-media-player-control-fg)',
        controls: 'flex-nowrap',
      },
    },
    size: {
      sm: {
        trigger:
          'size-(--ds-media-player-control-size-sm) [&_svg]:size-(--ds-media-player-icon-size-sm)',
        track: 'h-(--ds-media-player-track-size-sm)',
        thumb: 'size-(--ds-media-player-thumb-size-sm)',
        artwork: 'size-(--ds-media-player-artwork-size-sm)',
        title: 'text-label-md',
        description: 'text-body-sm',
      },
      md: {
        trigger:
          'size-(--ds-media-player-control-size-md) [&_svg]:size-(--ds-media-player-icon-size-md)',
        track: 'h-(--ds-media-player-track-size-md)',
        thumb: 'size-(--ds-media-player-thumb-size-md)',
        artwork: 'size-(--ds-media-player-artwork-size-md)',
        title: 'text-label-lg',
        description: 'text-body-sm',
      },
      lg: {
        trigger:
          'size-(--ds-media-player-control-size-lg) [&_svg]:size-(--ds-media-player-icon-size-lg)',
        track: 'h-(--ds-media-player-track-size-lg)',
        thumb: 'size-(--ds-media-player-thumb-size-lg)',
        artwork: 'size-(--ds-media-player-artwork-size-lg)',
        title: 'text-heading-lg',
        description: 'text-body-md',
      },
    },
  },
  compoundVariants: [
    // Theme colors around the media (contained, minimal)…
    {
      variant: ['contained', 'minimal'],
      class: {
        description: 'text-(--ds-media-player-control-fg-muted)',
        time: 'text-(--ds-media-player-control-fg-muted)',
        trigger: 'hover:bg-(--ds-media-player-control-hover)',
        track: 'bg-(--ds-media-player-control-track)',
        buffered: 'bg-(--ds-media-player-control-buffered)',
        range: 'bg-(--ds-media-player-control-range)',
        thumb: 'bg-(--ds-media-player-control-thumb)',
      },
    },
    // …the media colors over a video, whatever the theme.
    {
      variant: 'overlay',
      class: {
        description: 'text-(--ds-media-player-overlay-fg-muted)',
        time: 'text-(--ds-media-player-overlay-fg)',
        trigger: 'hover:bg-(--ds-media-player-overlay-hover)',
        track: 'bg-(--ds-media-player-overlay-track)',
        buffered: 'bg-(--ds-media-player-overlay-buffered)',
        range: 'bg-(--ds-media-player-overlay-range)',
        thumb: 'bg-(--ds-media-player-overlay-thumb)',
      },
    },
    // The seek bar takes a row of its own, but in the one-row `minimal`.
    {
      variant: ['contained', 'overlay'],
      class: { seek: 'basis-full' },
    },
    {
      variant: 'minimal',
      class: { seek: 'min-w-(--ds-media-player-volume-width) flex-1' },
    },
  ],
  defaultVariants: { variant: 'contained', size: 'md' },
})

/**
 * Controls that give way in a narrow player (the container below `sm`); the keyboard shortcuts still reach what they do.
 */
export const hideBelow = {
  sm: '@max-sm:hidden',
} as const

export type MediaPlayerVariants = VariantProps<typeof mediaPlayer>
export type Variant = NonNullable<MediaPlayerVariants['variant']>
export type Size = NonNullable<MediaPlayerVariants['size']>
