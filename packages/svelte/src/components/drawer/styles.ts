import { tv } from 'tailwind-variants/lite'

import {
  backdrop,
  closeTrigger,
  surfaceDescription,
  surfaceTitle,
  trigger,
} from '../../recipes'

export const styles = tv({
  slots: {
    root: '',
    backdrop,
    closeTrigger,
    content: [
      'relative flex w-full flex-col overflow-auto text-fg outline-none',
      'data-[state=open]:animate-slide-in data-[state=closed]:animate-slide-out',
    ],
    description: surfaceDescription,
    grabber:
      'absolute inset-x-0 flex h-xl cursor-grab touch-none items-center justify-center active:cursor-grabbing',
    grabberIndicator: 'h-2xs w-3xl rounded-full bg-border-strong',
    indent: 'transition-layout',
    indentBackground: 'bg-bg-subtle',
    positioner: [
      'fixed inset-0 z-(--ds-z-modal) flex items-end justify-center',
      'has-data-[swipe-direction=up]:items-start has-data-[swipe-direction=right]:justify-end has-data-[swipe-direction=left]:justify-start has-data-[swipe-direction=right]:items-stretch has-data-[swipe-direction=left]:items-stretch',
    ],
    // In the flow: it wraps what a swipe opens the drawer from (a strip at
    // an edge of the screen, a mini player…).
    swipeArea: '',
    title: `${surfaceTitle} pe-3xl`,
    trigger,
  },
  variants: {
    /**
     * `sheet`: a panel at the edge of the swipe direction. `full`: a sheet
     * on the canvas that fills the viewport (a player opened in full); it
     * clears the safe areas of an installed app.
     */
    size: {
      sheet: {
        content: [
          'gap-(--ds-dialog-gap) bg-surface-overlay p-(--ds-dialog-padding) pt-xl shadow-(--ds-dialog-shadow)',
          // Bottom sheet (default swipe direction).
          'max-h-[85dvh] max-w-(--ds-dialog-width-lg) rounded-t-(--ds-dialog-radius) [--slide-from:0_100%]',
          'data-[swipe-direction=up]:rounded-t-none data-[swipe-direction=up]:rounded-b-(--ds-dialog-radius) data-[swipe-direction=up]:[--slide-from:0_-100%]',
          'data-[swipe-direction=right]:h-full data-[swipe-direction=right]:max-h-none data-[swipe-direction=right]:max-w-(--ds-dialog-drawer-width) data-[swipe-direction=right]:rounded-none data-[swipe-direction=right]:[--slide-from:100%_0]',
          'data-[swipe-direction=left]:h-full data-[swipe-direction=left]:max-h-none data-[swipe-direction=left]:max-w-(--ds-dialog-drawer-width) data-[swipe-direction=left]:rounded-none data-[swipe-direction=left]:[--slide-from:-100%_0]',
        ],
        grabber: 'top-0',
      },
      full: {
        content: [
          'h-full bg-bg-canvas [--slide-from:0_100%]',
          'pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]',
        ],
        grabber: 'top-0',
      },
    },
  },
  defaultVariants: { size: 'sheet' },
})
