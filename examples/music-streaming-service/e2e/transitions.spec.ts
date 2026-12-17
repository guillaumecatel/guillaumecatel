import { expect, type Page, test } from '@playwright/test'

/** The cover goes from its card to its page, and back. */
test.use({ serviceWorkers: 'block' })

interface Move {
  duration: number
  /** What it animates: a size would wait for the scripts of the page. */
  properties: string[]
  /** Its size at the start, over the one at the end. */
  scale: number
}

/** Notes, for each transition, how the shared cover moves. */
const watch = (page: Page) =>
  page.addInitScript(() => {
    const moves: (Move | null)[] = []
    Object.assign(window, { moves })
    const start = document.startViewTransition.bind(document)
    document.startViewTransition = (update) => {
      const transition = start(update)
      // Once the app has set its own keyframes.
      const ready = transition.ready.then(
        () => new Promise((resolve) => setTimeout(resolve)),
      )
      ready.then(
        () => {
          const move = document
            .getAnimations()
            .find(
              ({ effect }) =>
                (effect as KeyframeEffect).pseudoElement ===
                '::view-transition-group(ds-shared)',
            )?.effect as KeyframeEffect | undefined
          moves.push(
            move
              ? {
                  duration: Number(move.getTiming().duration),
                  properties: Object.keys(move.getKeyframes()[0] ?? {}),
                  scale: Number(
                    /scale\(([\d.]+)/.exec(
                      String(move.getKeyframes()[0]?.transform),
                    )?.[1],
                  ),
                }
              : null,
          )
        },
        // Two elements with the same name, for one.
        (error) => moves.push(error.message),
      )
      return transition
    }
  })

const lastMove = async (page: Page, count: number) => {
  const moves = () =>
    page.evaluate(() => (window as unknown as { moves: Move[] }).moves)
  await expect.poll(async () => (await moves()).length).toBe(count)
  return (await moves())[count - 1]
}

/** No name is left for the next transition to trip on. */
const expectClean = (page: Page) =>
  expect
    .poll(() =>
      page.evaluate(
        () =>
          [...document.querySelectorAll<HTMLElement>('[data-cover]')].filter(
            ({ style }) => style.viewTransitionName,
          ).length,
      ),
    )
    .toBe(0)

test('the cover of an album goes to its page and back', async ({ page }) => {
  await watch(page)
  await page.goto('/artist/9')
  const main = page.getByRole('main')
  // The picture of the artist is on the page too: the pressed card moves.
  const card = main.locator('[data-component="MediaCard.Root"]').first()
  await card.scrollIntoViewIfNeeded()
  await card.getByRole('link').click()
  await expect(page).toHaveURL(/\/album\/\d+$/)
  const there = await lastMove(page, 1)
  expect(there?.duration).toBeGreaterThan(0)
  expect(there?.scale).toBeLessThan(1)
  expect(there?.properties).toContain('transform')
  expect(there?.properties).not.toContain('width')
  await expectClean(page)

  await page.goBack()
  await expect(page).toHaveURL(/\/artist\/9$/)
  const back = await lastMove(page, 2)
  expect(back?.duration).toBeGreaterThan(0)
  expect(back?.scale).toBeGreaterThan(1)
  expect(back?.properties).not.toContain('width')
  await expectClean(page)
})

test('a page without the cover only fades', async ({ page }) => {
  await watch(page)
  await page.goto('/settings')
  await page.getByRole('link', { name: 'Home' }).first().click()
  await expect(page).toHaveURL(/\/$/)
  expect(await lastMove(page, 1)).toBeNull()
})

test('nothing moves with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await watch(page)
  await page.goto('/artist/9')
  const card = page.locator('[data-component="MediaCard.Root"]').first()
  await card.scrollIntoViewIfNeeded()
  await card.getByRole('link').click()
  await expect(page).toHaveURL(/\/album\/\d+$/)
  const move = await lastMove(page, 1)
  expect(move?.duration ?? 0).toBe(0)
})
