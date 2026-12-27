import { tv } from 'tailwind-variants/lite'

/*
 * Each part resolves its own slot: they need no context, so they compose in
 * an `.astro` file (a server island's fallback) as well as in Svelte.
 */
export const skeleton = tv({
  slots: {
    root: 'block',
    block: 'block max-w-full animate-pulse bg-(--ds-skeleton-color)',
    text: 'flex flex-col',
    // A line takes the height of a line of its text style; its bar, the
    // height of a capital letter, like the text it stands for.
    line: 'flex h-lh items-center',
    bar: 'block h-[1cap] animate-pulse rounded-(--ds-skeleton-radius) bg-(--ds-skeleton-color)',
    label: 'sr-only',
  },
  variants: {
    /** Width over height, as `Image`. */
    ratio: {
      auto: {},
      square: { block: 'aspect-square' },
      landscape: { block: 'aspect-4/3' },
      portrait: { block: 'aspect-3/4' },
      video: { block: 'aspect-16/9' },
    },
    /**
     * `full` fills its container; `sm`, `md` and `lg` are square thumbnails,
     * as `Image`; `control-*` are the square of an icon button or a control
     * of that size, following the density.
     */
    size: {
      full: { block: 'w-full' },
      sm: { block: 'size-avatar-md' },
      md: { block: 'size-avatar-lg' },
      lg: { block: 'size-avatar-xl' },
      'control-sm': { block: 'size-(--ds-control-height-sm)' },
      'control-md': { block: 'size-(--ds-control-height-md)' },
      'control-lg': { block: 'size-(--ds-control-height-lg)' },
    },
    shape: {
      square: { block: 'rounded-none' },
      rounded: { block: 'rounded-element' },
      circle: { block: 'rounded-full' },
    },
    /** Text style the lines stand for: their height follows it. */
    variant: {
      'heading-xl': { text: 'text-heading-xl' },
      'heading-lg': { text: 'text-heading-lg' },
      'heading-md': { text: 'text-heading-md' },
      'heading-sm': { text: 'text-heading-sm' },
      'body-lg': { text: 'text-body-lg' },
      'body-md': { text: 'text-body-md' },
      'body-sm': { text: 'text-body-sm' },
      'label-lg': { text: 'text-label-lg' },
      'label-md': { text: 'text-label-md' },
      'label-sm': { text: 'text-label-sm' },
      caption: { text: 'text-caption' },
    },
    /** Width of a line (the last one of a paragraph). */
    width: {
      full: { bar: 'w-full' },
      lg: { bar: 'w-3/4' },
      md: { bar: 'w-1/2' },
      sm: { bar: 'w-1/4' },
    },
  },
  defaultVariants: {
    ratio: 'square',
    size: 'full',
    shape: 'square',
    variant: 'body-md',
    width: 'full',
  },
})
