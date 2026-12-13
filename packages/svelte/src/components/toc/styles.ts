import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'flex gap-2xl',
    content:
      'flex min-w-0 flex-1 flex-col overflow-y-auto rounded-element-sm outline-none focus-visible:focus-ring',
    // Zag positions the indicator (absolute) from the active items, relative to the list.
    indicator: [
      '-start-(--ds-toc-indicator-thickness) w-(--ds-toc-indicator-thickness) rounded-full bg-(--ds-toc-indicator)',
      'h-(--height) top-(--top) transition-layout',
    ],
    item: 'flex [--toc-depth:calc(var(--depth,1)-1)]',
    link: [
      'block w-full rounded-element-sm py-(--ds-toc-padding-y) ps-[calc(var(--ds-toc-indent)*(var(--toc-depth)+1))]',
      'text-body-sm text-fg-muted no-underline outline-none transition-control hover:text-fg focus-visible:focus-ring',
      'data-active:text-action-fg data-active:font-medium',
    ],
    list: 'relative flex flex-col border-s border-border',
    nav: 'flex shrink-0 flex-col gap-md',
    title: 'text-label-sm text-fg-muted',
  },
  variants: {},
  defaultVariants: {},
})
