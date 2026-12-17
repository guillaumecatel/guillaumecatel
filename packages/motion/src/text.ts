import { type Autoplay, onVisible } from './autoplay'
import { enter } from './enter'
import { type Entrance, resolveEntrance } from './entrance'
import { type Motion, still } from './motion'
import { isMixed, linesOf, wordsOf } from './words'

export type { Autoplay, Motion }

export interface RevealTextOptions extends Omit<Entrance, 'targets'> {
  /** What comes one after the other. @default 'words' */
  by?: 'words' | 'lines'
  /** `visible`: on scroll. `false`: hidden until `play()`. @default true */
  autoplay?: Autoplay
}

/** Puts each word of a copy of the content in its own box. */
function split(root: HTMLElement): HTMLElement[] {
  const copy = document.createDocumentFragment()
  copy.append(...[...root.childNodes].map((node) => node.cloneNode(true)))
  const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT)
  const texts: Text[] = []
  while (walker.nextNode()) texts.push(walker.currentNode as Text)

  const words: HTMLElement[] = []
  for (const text of texts) {
    const parts = wordsOf(text.data).map((part) => {
      if (!part.trim()) return part
      const word = document.createElement('span')
      word.style.display = 'inline-block'
      word.textContent = part
      words.push(word)
      return word
    })
    text.replaceWith(...parts)
  }
  root.replaceChildren(copy)
  return words
}

/**
 * Brings a title or a short text into view, word by word or line by line. Never
 * letter by letter: it would undo the ligatures, and Arabic joins its letters.
 *
 * The words are those of a copy: the nodes of the page come back at the end, so a
 * framework can go on updating them.
 */
export function revealText(
  root: HTMLElement,
  {
    by = 'words',
    stagger = by === 'words' ? 'instant' : 'fast',
    autoplay = true,
    ...options
  }: RevealTextOptions = {},
): Motion {
  const entrance = resolveEntrance(root, { ...options, stagger })
  if (!entrance.duration) return still()

  const { promise, resolve } = Promise.withResolvers<void>()
  const nodes = [...root.childNodes]
  const { opacity } = root.style
  let motion: Motion | undefined
  let over = false
  let unwatch: (() => void) | undefined

  const end = () => {
    if (over) return
    over = true
    unwatch?.()
    root.style.opacity = opacity
    if (motion) root.replaceChildren(...nodes)
    resolve()
  }
  const play = () => {
    if (over) return
    unwatch?.()
    if (motion) {
      motion.play()
      return
    }
    // Split when it starts: the fonts and the width of the page are there.
    const { direction } = getComputedStyle(root)
    const words = isMixed(root.textContent, direction) ? [] : split(root)
    const lines =
      by === 'lines'
        ? linesOf(words.map((word) => word.getBoundingClientRect()))
        : undefined
    root.style.opacity = opacity
    motion = enter(
      words.length > 0 ? words : [root],
      entrance,
      (_, index = 0) => entrance.delay(_, lines?.[index] ?? index),
      true,
    )
    motion.finished.then(end)
  }

  if (autoplay === true) play()
  else root.style.opacity = '0'
  if (autoplay === 'visible') unwatch = onVisible([root], play, end)

  return {
    finished: promise,
    play,
    pause: () => motion?.pause(),
    revert() {
      motion?.revert()
      end()
    },
  }
}
