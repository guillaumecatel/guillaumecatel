/**
 * When an animation starts: at once, when one of its elements scrolls into view
 * (`visible`), or with `play()` (`false`).
 */
export type Autoplay = boolean | 'visible'

/**
 * Calls `play` once one of the elements shows in the viewport, and `print` before
 * the page is printed: what never showed must be on the paper. Returns what stops
 * both.
 */
export function onVisible(
  elements: HTMLElement[],
  play: () => void,
  print: () => void,
) {
  const observer = new IntersectionObserver((entries) => {
    if (entries.some(({ isIntersecting }) => isIntersecting)) play()
  })
  for (const element of elements) observer.observe(element)
  window.addEventListener('beforeprint', print, { once: true })
  return () => {
    observer.disconnect()
    window.removeEventListener('beforeprint', print)
  }
}
