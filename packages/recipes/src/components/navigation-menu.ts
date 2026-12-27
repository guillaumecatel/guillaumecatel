import { tv } from 'tailwind-variants/lite'

import { listItem, popoverSurface } from '../shared'

/*
 * Without a viewport, each content opens in place as a dropdown under (or
 * beside, when vertical) its item: `in-data-[part=item]`. With a viewport,
 * Ark UI moves the open content into it, and the viewport is the surface.
 * Classes are written out in full so that Tailwind finds them.
 */
const dropdown = [
  'in-data-[part=item]:absolute in-data-[part=item]:z-(--ds-z-dropdown) in-data-[part=item]:rounded-(--ds-popover-radius) in-data-[part=item]:border in-data-[part=item]:border-border',
  'in-data-[part=item]:bg-surface-raised in-data-[part=item]:shadow-(--ds-popover-shadow)',
  'in-data-[part=item]:data-[state=open]:animate-enter',
  'in-data-[part=item]:data-[orientation=horizontal]:top-full in-data-[part=item]:data-[orientation=horizontal]:start-0 in-data-[part=item]:data-[orientation=horizontal]:mt-2xs',
  'in-data-[part=item]:data-[orientation=vertical]:top-0 in-data-[part=item]:data-[orientation=vertical]:start-full in-data-[part=item]:data-[orientation=vertical]:ms-2xs',
]

export const navigationMenu = tv({
  slots: {
    root: 'relative flex',
    arrow: '',
    content: [
      'grid min-w-layout-xs gap-3xs p-(--ds-popover-list-padding) text-fg outline-none',
      ...dropdown,
    ],
    indicator: [
      'start-0 rounded-full bg-(--ds-navigation-menu-indicator) transition-layout',
      'data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:h-(--ds-navigation-menu-indicator-thickness) data-[orientation=horizontal]:w-(--trigger-width) data-[orientation=horizontal]:translate-x-(--trigger-x)',
      'data-[orientation=vertical]:top-0 data-[orientation=vertical]:w-(--ds-navigation-menu-indicator-thickness) data-[orientation=vertical]:h-(--trigger-height) data-[orientation=vertical]:translate-y-(--trigger-y)',
    ],
    item: 'relative',
    itemIndicator:
      'inline-flex items-center text-fg-muted transition-layout data-[state=open]:rotate-180 [&_svg]:size-icon-sm',
    link: [
      `${listItem} no-underline hover:bg-neutral-subtle focus-visible:focus-ring`,
      'data-current:text-action-fg',
      // A top-level link (direct child of an item) matches the triggers.
      '[[data-part=item]>&]:h-(--ds-navigation-menu-height) [[data-part=item]>&]:px-(--ds-navigation-menu-padding-x) [[data-part=item]>&]:text-action-md',
    ],
    list: [
      'relative flex gap-3xs',
      'data-[orientation=horizontal]:items-center data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
    ],
    trigger: [
      'inline-flex h-(--ds-navigation-menu-height) w-full cursor-pointer items-center justify-between gap-2xs rounded-(--ds-navigation-menu-radius) px-(--ds-navigation-menu-padding-x)',
      'text-action-md text-fg outline-none transition-control hover:bg-neutral-subtle focus-visible:focus-ring data-[state=open]:bg-neutral-subtle',
    ],
    viewport: `${popoverSurface} relative h-(--viewport-height) w-(--viewport-width) overflow-hidden transition-layout`,
    viewportPositioner: 'absolute top-full start-0 z-(--ds-z-dropdown) pt-2xs',
  },
  variants: {},
  defaultVariants: {},
})
