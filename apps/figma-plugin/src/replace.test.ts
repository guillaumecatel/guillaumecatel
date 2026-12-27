import { expect, test } from 'bun:test'

import { type Main, replaceMains } from './replace'

/** A component Figma refuses to read once removed. */
function component(name: string, y: number, height: number) {
  let removed = false
  return {
    type: 'COMPONENT',
    name,
    x: 0,
    y,
    get height() {
      if (removed) throw new Error('The node does not exist')
      return height
    },
    remove() {
      removed = true
    },
    get removed() {
      return removed
    },
  }
}

test('a component drawn again takes the place and the instances of the old one', async () => {
  const old = component('Button', 100, 50)
  const next = component('Button', 0, 80)
  const below = component('Card', 300, 50)
  const instance = {
    main: old,
    getMainComponentAsync: async () => instance.main,
    swapComponent: (main: typeof old) => {
      instance.main = main
    },
  }
  let pagesLoaded = false
  ;(globalThis as Record<string, unknown>).figma = {
    loadAllPagesAsync: async () => {
      pagesLoaded = true
    },
    root: {
      findAllWithCriteria: () => {
        if (!pagesLoaded) throw new Error('call loadAllPagesAsync first')
        return [instance]
      },
    },
  }
  const main = (node: object) => node as unknown as Main
  const page = { children: [next, below] } as unknown as PageNode

  const swapped = await replaceMains(page, main(next), {
    same: [main(old)],
    existing: main(old),
    at: { x: 0, y: 100 },
  })

  expect(swapped).toBe(1)
  expect(instance.main).toBe(next)
  expect(old.removed).toBe(true)
  expect(next.y).toBe(100)
  expect(below.y).toBe(330)
})
