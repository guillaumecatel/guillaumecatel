import { tv } from 'tailwind-variants/lite'

/**
 * How far along a short journey is: one mark per step, those done filled. For
 * steps with a name, or to go back to, use `Steps`.
 */
export const stepBar = tv({
  slots: {
    root: 'flex w-full min-w-0 gap-2xs',
    step: 'h-2xs flex-1 rounded-full bg-control-track transition-control data-[state=complete]:bg-(--ds-steps-separator-complete)',
  },
})
