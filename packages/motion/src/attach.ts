import type { Motion } from './motion'

/**
 * Ties an animation to the life of an element: created with it, reverted when
 * it goes. The function it returns is a Svelte attachment and a React 19 `ref`.
 */
export const attach =
  <Options extends unknown[]>(
    create: (element: HTMLElement, ...options: Options) => Motion,
    ...options: Options
  ) =>
  (element: HTMLElement) => {
    const motion = create(element, ...options)
    return () => motion.revert()
  }
