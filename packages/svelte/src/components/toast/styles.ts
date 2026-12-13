import { tv } from 'tailwind-variants/lite'

import { button, iconTrigger } from '../../recipes'

export const styles = tv({
  slots: {
    root: [
      'relative grid w-(--ds-toast-width) max-w-[calc(100vw-var(--ds-space-xl))] grid-cols-[1fr_auto] items-start gap-x-sm gap-y-(--ds-toast-gap)',
      'overflow-hidden rounded-(--ds-toast-radius) border border-border bg-surface-raised p-(--ds-toast-padding) ps-[calc(var(--ds-toast-padding)+var(--ds-toast-accent-width))] text-fg shadow-(--ds-toast-shadow)',
      'before:absolute before:inset-y-0 before:start-0 before:w-(--ds-toast-accent-width) before:bg-neutral-solid',
      'data-[type=success]:before:bg-success-solid data-[type=error]:before:bg-danger-solid data-[type=warning]:before:bg-warning-solid data-[type=info]:before:bg-info-solid data-[type=loading]:before:bg-accent-solid',
      // Stacking and enter/exit motion, driven by Ark UI's CSS variables.
      '[translate:var(--x)_var(--y)] [scale:var(--scale)] z-(--z-index) h-(--height) opacity-(--opacity) will-change-transform',
      '[transition-property:translate,scale,opacity,height,box-shadow] duration-(--ds-duration-slow) ease-decelerate',
      'data-[state=closed]:duration-(--ds-duration-normal) data-[state=closed]:ease-accelerate',
    ],
    actionTrigger: `${button({ variant: 'outline', tone: 'neutral', size: 'sm' })} col-start-1 justify-self-start`,
    closeTrigger: `${iconTrigger} col-start-2 row-start-1 -me-2xs -mt-2xs`,
    description: 'col-start-1 text-body-sm text-fg-muted',
    title: 'col-start-1 text-action-md text-fg',
    toaster: 'z-(--ds-z-toast)',
  },
  variants: {},
  defaultVariants: {},
})
