import { tv } from 'tailwind-variants/lite'

export const marquee = tv({
  slots: {
    root: 'relative flex w-full overflow-hidden [--marquee-spacing:var(--ds-marquee-gap)]',
    content: [
      'flex shrink-0 items-center gap-(--ds-marquee-gap) pe-(--ds-marquee-gap)',
      // Paused on interaction (`pauseOnInteraction`), still for reduced motion.
      'animate-marquee in-data-paused:[animation-play-state:paused] reduced-motion:animate-none',
    ],
    edge: [
      'pointer-events-none absolute inset-y-0 z-(--ds-z-raised) w-(--ds-marquee-edge-size)',
      'data-[side=start]:start-0 data-[side=start]:bg-linear-to-r data-[side=start]:from-(--ds-marquee-edge) data-[side=start]:to-transparent',
      'data-[side=end]:end-0 data-[side=end]:bg-linear-to-l data-[side=end]:from-(--ds-marquee-edge) data-[side=end]:to-transparent',
    ],
    item: 'shrink-0 text-action-lg text-fg-muted',
    viewport: 'flex overflow-hidden',
  },
  variants: {},
  defaultVariants: {},
})
