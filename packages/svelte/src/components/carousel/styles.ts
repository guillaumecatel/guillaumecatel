import { tv } from 'tailwind-variants/lite'

import { iconTrigger } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'relative flex w-full flex-col gap-(--ds-carousel-gap)',
    autoplayIndicator: 'inline-flex items-center [&_svg]:size-icon-sm',
    autoplayTrigger: iconTrigger,
    control: 'flex items-center justify-between gap-(--ds-carousel-gap)',
    indicator: [
      'relative h-(--ds-carousel-indicator-size) w-(--ds-carousel-indicator-size) cursor-pointer rounded-full bg-(--ds-carousel-indicator) text-transparent',
      'outline-none transition-layout target-min focus-visible:focus-ring',
      'data-current:w-(--ds-carousel-indicator-active-width) data-current:bg-(--ds-carousel-indicator-active)',
    ],
    indicatorGroup:
      'flex flex-row items-center justify-center gap-(--ds-carousel-gap)',
    item: 'min-w-0 flex-1',
    itemGroup: 'flex min-w-0 flex-1 overflow-hidden scrollbar-none',
    nextTrigger: iconTrigger,
    prevTrigger: iconTrigger,
    progressText: 'text-caption text-fg-muted tabular-nums',
  },
  variants: {
    /**
     * `slides`: one picture after the other, clipped to rounded corners.
     * `cards`: a row of cards of the `carousel.card-width` token (set
     * `autoSize`, and `slidesPerPage` to page through), whose highlight may
     * overflow them: the row leaves it room around, while its cards stay
     * aligned with the content around the carousel. In a content that bleeds
     * (`Section.Content bleed`), the row runs to the edges of the container.
     */
    layout: {
      slides: {
        item: 'overflow-hidden rounded-surface [&_img]:h-auto [&_img]:w-full [&_img]:object-cover',
        itemGroup: 'rounded-surface',
      },
      cards: {
        item: 'w-(--ds-carousel-card-width)',
        // Inset by the highlight's room, or by the gutter the row bleeds
        // into (`--bleed-inset`, set by `Section.Content bleed`).
        itemGroup: [
          '[--carousel-inset:var(--bleed-inset,var(--ds-space-2xs))]',
          '-my-2xs py-2xs scroll-py-2xs -mx-(--carousel-inset) px-(--carousel-inset) scroll-px-(--carousel-inset)',
        ],
      },
    },
  },
  defaultVariants: { layout: 'slides' },
})
