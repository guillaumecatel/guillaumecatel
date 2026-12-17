/** What every animation returns: its controls, and its cleanup. */
export interface Motion {
  /** Resolves at the end of the animation, or when it is reverted. */
  readonly finished: Promise<void>
  play(): void
  pause(): void
  /** Stops the animation and removes the styles it set. */
  revert(): void
}

/** Nothing to animate (reduced motion, no element): the content stays as it is. */
export const still = (): Motion => ({
  finished: Promise.resolve(),
  play() {},
  pause() {},
  revert() {},
})
