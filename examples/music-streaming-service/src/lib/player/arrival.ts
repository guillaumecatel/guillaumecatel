import { readDuration, readEasing } from '@guillaumecatel/motion/tokens'

/**
 * The player's bar slides up over the page when the first track plays. The page
 * keeps its height meanwhile, and only gives the bar its room once covered: nothing
 * in it jumps. Returns what ends it.
 */
export const enterBar = (bar: HTMLElement) => {
  const footer = bar.closest<HTMLElement>('[data-component="Shell.Footer"]')
  const duration = readDuration(bar, 'slow')
  if (!footer || !duration) return
  const height = `${bar.offsetHeight}px`
  const timing = {
    duration,
    easing: `cubic-bezier(${readEasing(bar, 'decelerate')})`,
  }

  footer.style.marginBlockStart = `-${height}`
  const animations = [
    // The surface of the footer rises with the bar.
    footer.animate(
      { clipPath: [`inset(${height} 0 0)`, 'inset(0 0 0)'] },
      timing,
    ),
    // The bar comes from behind the tabs below it.
    bar.animate(
      {
        translate: [`0 ${height}`, '0 0'],
        clipPath: [`inset(0 0 ${height})`, 'inset(0 0 0)'],
      },
      timing,
    ),
  ]
  const end = () => {
    footer.style.marginBlockStart = ''
    for (const animation of animations) animation.cancel()
  }
  animations[0]?.finished.then(end, () => {})
  return end
}
