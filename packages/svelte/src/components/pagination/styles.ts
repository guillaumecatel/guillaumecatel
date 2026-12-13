import { tv } from 'tailwind-variants/lite'

import { button } from '../../recipes'

const navItem = button({ variant: 'ghost', tone: 'neutral', iconOnly: true })

export const styles = tv({
  slots: {
    root: 'flex flex-wrap items-center gap-(--ds-pagination-gap)',
    ellipsis:
      'inline-flex items-center justify-center text-fg-muted [&_svg]:size-icon-sm',
    firstTrigger: navItem,
    item: `${navItem} tabular-nums data-selected:bg-action-solid data-selected:text-action-on-solid data-selected:hover:bg-action-solid-hover`,
    lastTrigger: navItem,
    nextTrigger: navItem,
    prevTrigger: navItem,
  },
  variants: {
    size: {
      sm: { root: '[&>*]:size-(--ds-pagination-size-sm) [&>*]:text-action-sm' },
      md: { root: '[&>*]:size-(--ds-pagination-size-md)' },
      lg: { root: '[&>*]:size-(--ds-pagination-size-lg) [&>*]:text-action-lg' },
    },
  },
  defaultVariants: { size: 'md' },
})
