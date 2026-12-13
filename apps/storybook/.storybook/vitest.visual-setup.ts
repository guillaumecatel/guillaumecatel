/// <reference types="@vitest/browser-playwright" />
/**
 * Loaded by the `visual*` Vitest projects only: exposes the screenshot
 * assertion to the `afterEach` hook of the Storybook preview, which must not
 * import Vitest (it is also bundled in the Storybook UI).
 */
import { expect } from 'vitest'

declare global {
  var __matchScreenshot:
    | ((element: HTMLElement, storyId: string) => Promise<void>)
    | undefined
}

// One baseline per story and variant: the projects share the test files.
const variant =
  (import.meta.env.STORYBOOK_VARIANT as string | undefined) ?? 'light'

/**
 * Shows the poster of a video in place of its current frame. After a seek, a
 * slow machine (the CI) keeps painting the previous frame: the screenshots
 * compare the player, not the decoder.
 */
const showPoster = async (video: HTMLVideoElement) => {
  // Moves the frame out of the box of the video, over its background.
  video.style.objectPosition = '0 -9999px'
  if (!video.poster) return
  video.style.background = `url("${video.poster}") center / cover`
  const poster = new Image()
  poster.src = video.poster
  await poster.decode()
}

globalThis.__matchScreenshot = async (element, storyId) => {
  // Screenshots are taken once the web fonts are loaded, not in a fallback.
  await document.fonts.ready
  await Promise.all([...element.querySelectorAll('video')].map(showPoster))
  // Every variant runs at once: on a busy machine, two identical captures in a
  // row take longer than the 5 seconds allowed by default.
  await expect
    .element(element)
    .toMatchScreenshot(`${storyId}--${variant}`, { timeout: 25_000 })
}
