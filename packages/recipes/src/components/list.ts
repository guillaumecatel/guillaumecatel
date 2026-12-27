import { tv } from 'tailwind-variants/lite'

/**
 * Things of one kind, one per line, with a few words at both ends. The list
 * styles its own items, without context: the parts also work in an Astro page,
 * and a list inside another one keeps its look.
 */
export const list = tv({
  slots: {
    root: 'flex min-w-0 flex-col',
    item: 'flex min-w-0 flex-wrap items-center justify-between gap-x-md gap-y-2xs',
  },
  variants: {
    variant: {
      lines: {
        root: '*:border-b *:border-border *:py-sm *:last:border-b-0',
      },
      tiles: {
        root: 'gap-xs *:rounded-element *:bg-neutral-subtle *:p-md',
      },
    },
  },
  defaultVariants: { variant: 'lines' },
})
