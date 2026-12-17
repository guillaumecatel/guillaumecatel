import type { Motion } from '@guillaumecatel/motion/sequence'

/**
 * The player opened from its bar comes part by part: the record, the title, then
 * the controls (`data-enter`). The timeline is only loaded once there is a track to
 * open; opened before it is there, the player shows at once.
 */
let sequence:
  | typeof import('@guillaumecatel/motion/sequence').sequence
  | undefined

export const prepareOpening = async () => {
  sequence ??= (await import('@guillaumecatel/motion/sequence')).sequence
}

export const enterView = (view: HTMLElement): Motion | undefined =>
  sequence?.(view, [
    { targets: '[data-enter="record"]', distance: 'xl' },
    { targets: '[data-enter="title"]', overlap: 'normal' },
    { targets: '[data-enter="controls"]', overlap: 'normal' },
  ])
