import { expect, type Page, test } from '@playwright/test'

/** What comes into view, and what must never wait to. */
test.use({ serviceWorkers: 'block' })

/** Notes the parts an animation brings into view, by name. */
const watch = (page: Page) =>
  page.addInitScript(() => {
    const entered: string[] = []
    Object.assign(window, { entered })
    const { animate } = Element.prototype
    Element.prototype.animate = function (keyframes, options) {
      if (keyframes && 'opacity' in keyframes) {
        const part = (this as HTMLElement).dataset.component
        const parent = this.parentElement?.dataset.component
        entered.push(parent === 'PageHeader.Content' ? parent : (part ?? ''))
      }
      return animate.call(this, keyframes, options)
    }
  })

const entered = (page: Page, part: string) =>
  page.evaluate(
    (name) =>
      (window as unknown as { entered: string[] }).entered.filter(
        (entry) => entry === name,
      ).length,
    part,
  )

/** All there, with no style left behind. */
const expectSettled = (page: Page, selector: string) =>
  expect
    .poll(() =>
      page
        .locator(selector)
        .evaluateAll((elements) =>
          elements.every(
            (element) =>
              getComputedStyle(element).opacity === '1' &&
              !(element as HTMLElement).style.opacity,
          ),
        ),
    )
    .toBe(true)

const CONTENT = '[data-component="PageHeader.Content"] > *'

test('the text of a page comes in forward, never on load or on the way back', async ({
  page,
}) => {
  await watch(page)
  await page.goto('/album/42')
  await page.waitForLoadState('networkidle')
  expect(await entered(page, 'PageHeader.Content')).toBe(0)

  const main = page.getByRole('main')
  await main.getByRole('link', { name: 'Test Artist' }).first().click()
  await expect(page).toHaveURL(/\/artist\/9$/)
  await expect.poll(() => entered(page, 'PageHeader.Content')).toBe(4)
  await expectSettled(page, CONTENT)

  await page.goBack()
  await expect(page).toHaveURL(/\/album\/42$/)
  await page.waitForLoadState('networkidle')
  expect(await entered(page, 'PageHeader.Content')).toBe(4)
  await expectSettled(page, CONTENT)
})

test('the tracks come row by row, forward only', async ({ page }) => {
  // Every row on the screen: those below wait for the scroll.
  await page.setViewportSize({ width: 1280, height: 1600 })
  await watch(page)
  await page.goto('/album/42')
  await page.waitForLoadState('networkidle')
  expect(await entered(page, 'Table.Row')).toBe(0)

  await page
    .getByRole('main')
    .getByRole('link', { name: 'Test Artist' })
    .first()
    .click()
  await expect(page).toHaveURL(/\/artist\/9$/)
  await expect.poll(() => entered(page, 'Table.Row')).toBeGreaterThan(1)
  await expectSettled(page, '[data-component="Table.Row"]')
  const rows = await entered(page, 'Table.Row')

  await page.goBack()
  await expect(page).toHaveURL(/\/album\/42$/)
  await page.waitForLoadState('networkidle')
  expect(await entered(page, 'Table.Row')).toBe(rows)
  await expectSettled(page, '[data-component="Table.Row"]')
})

test('the shelves come in place of their skeletons, or on scroll', async ({
  page,
}) => {
  await watch(page)
  // Deezer takes its time.
  await page.route('**/_server-islands/HomeShelf*', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    await route.continue()
  })
  await page.goto('/')
  await expect(page.locator('[data-component="Skeleton.Root"]')).toHaveCount(0)
  expect(await entered(page, 'Carousel.Item')).toBeGreaterThan(0)

  // The last one waits for the scroll.
  const last = page.locator(
    '[data-component="Shell.Main"] [data-component="Section.Root"]',
  )
  const card = last.last().locator('[data-component="Carousel.Item"]').first()
  await expect(card).toHaveCSS('opacity', '0')
  await card.scrollIntoViewIfNeeded()
  await expect(card).toHaveCSS('opacity', '1')
})

test('the fans of an artist count up to their number', async ({ page }) => {
  await page.goto('/artist/9')
  const line = page.locator('[data-count]')
  const text = await line.textContent()

  await page.addInitScript(() => {
    const lines = new Set<string>()
    const widths = new Set<number>()
    Object.assign(window, { lines, widths })
    const range = document.createRange()
    const note = () => {
      const line = document.querySelector('[data-count]')
      if (line) {
        lines.add(line.textContent)
        range.selectNodeContents(line)
        widths.add(range.getBoundingClientRect().width)
      }
      requestAnimationFrame(note)
    }
    note()
  })
  await page.goto('/album/42')
  await page
    .getByRole('main')
    .getByRole('link', { name: 'Test Artist' })
    .first()
    .click()
  await expect(page).toHaveURL(/\/artist\/9$/)
  await expect(line.locator('span span')).toHaveCount(1)
  await expect(line.locator('span span')).toHaveCount(0)
  expect(await line.textContent()).toBe(text)
  const lines = await page.evaluate(() => [
    ...(window as unknown as { lines: Set<string> }).lines,
  ])
  expect(lines.length).toBeGreaterThan(2)
  // What follows the number never moves.
  const widths = await page.evaluate(() => [
    ...(window as unknown as { widths: Set<number> }).widths,
  ])
  expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(0.5)
})

test('the tracks below the screen wait for the scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 500 })
  await page.goto('/settings')
  await page.goto('/artist/9')
  const rows = page.locator(
    '[data-component="Table.Body"] [data-component="Table.Row"]',
  )
  const last = rows.last()
  await expect(last).toHaveCSS('opacity', '0')
  await rows.nth(1).scrollIntoViewIfNeeded()
  await expect(rows.nth(1)).toHaveCSS('opacity', '1')
  // One below still waits: each row comes on its own.
  await expect(last).toHaveCSS('opacity', '0')
  await last.scrollIntoViewIfNeeded()
  await expect(last).toHaveCSS('opacity', '1')
  await expectSettled(page, '[data-component="Table.Row"]')
})

test('the results come in when a tab, a filter or a sort changes', async ({
  page,
}) => {
  await watch(page)
  await page.goto('/search?q=test')
  await page.waitForLoadState('networkidle')
  expect(await entered(page, 'MediaCard.Root')).toBe(0)
  await page.getByRole('tab', { name: 'Albums' }).click()
  await expect.poll(() => entered(page, 'MediaCard.Root')).toBeGreaterThan(0)
  await page.getByRole('tab', { name: 'Tracks' }).click()
  await expect.poll(() => entered(page, 'Table.Row')).toBeGreaterThan(0)

  await page.goto('/library')
  await page.waitForLoadState('networkidle')
  const before = await entered(page, 'MediaCard.Root')
  await page.getByText('Albums', { exact: true }).last().click()
  await expect
    .poll(() => entered(page, 'MediaCard.Root'))
    .toBeGreaterThan(before)
  const filtered = await entered(page, 'MediaCard.Root')
  await page.getByRole('button', { name: /^Sort/ }).click()
  await page.getByRole('menuitemradio').last().click()
  await expect
    .poll(() => entered(page, 'MediaCard.Root'))
    .toBeGreaterThan(filtered)
  await expectSettled(page, 'main [data-component="MediaCard.Root"]')
})

test('every page comes in when opened', async ({ page }) => {
  await watch(page)
  await page.goto('/settings')
  await page.waitForLoadState('networkidle')
  expect(await entered(page, 'Heading.Root')).toBe(0)

  await page
    .getByRole('link', { name: 'Home' })
    .filter({ visible: true })
    .first()
    .click()
  await expect(page).toHaveURL(/\/$/)
  await expect.poll(() => entered(page, 'Heading.Root')).toBeGreaterThan(0)
  await expect.poll(() => entered(page, 'Carousel.Item')).toBeGreaterThan(0)
  await expectSettled(page, '[data-component="Heading.Root"]')
})

for (const width of [1280, 390]) {
  test(`the bar of the player slides over the page at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/album/42')
    await page.waitForLoadState('networkidle')
    await page.evaluate(() => {
      const frames: { page: number; hidden: number }[] = []
      Object.assign(window, { frames })
      const height = (name: string) =>
        document.querySelector<HTMLElement>(`[data-component="${name}"]`)
          ?.offsetHeight ?? 0
      const note = () => {
        const bar = document.querySelector(
          '[data-component="MediaPlayer.Root"]',
        )
        const footer = document.querySelector('[data-component="Shell.Footer"]')
        if (bar && footer) {
          const [, top = '0'] =
            /inset\(([\d.]+)/.exec(getComputedStyle(footer).clipPath) ?? []
          frames.push({ page: height('Shell.Main'), hidden: Number(top) })
        }
        requestAnimationFrame(note)
      }
      Object.assign(window, { before: height('Shell.Main') })
      note()
    })
    await page
      .locator('[data-component="Table.Body"] [data-component="Table.Row"]')
      .first()
      .locator('td')
      .last()
      .click()
    const footer = page.locator('[data-component="Shell.Footer"]')
    await expect(
      page.locator('[data-component="MediaPlayer.Root"]'),
    ).toBeVisible()
    await expect
      .poll(() => footer.evaluate((el) => el.style.marginBlockStart))
      .toBe('')

    const { before, frames } = await page.evaluate(() => {
      const { before, frames } = window as unknown as {
        before: number
        frames: { page: number; hidden: number }[]
      }
      return { before, frames }
    })
    expect(frames[0]?.hidden).toBeGreaterThan(0)
    // The page only shrinks once the bar covers it.
    for (const frame of frames) {
      if (frame.hidden > 0) expect(frame.page).toBe(before)
    }
    expect(frames.at(-1)?.page).toBeLessThan(before)
  })
}

test('the player comes part by part from the bar, not when it is the page', async ({
  page,
}) => {
  await page.addInitScript(() => {
    let hidden = false
    const note = () => {
      const part = document.querySelector<HTMLElement>(
        '[data-enter="controls"]',
      )
      if (part && getComputedStyle(part).opacity === '0') hidden = true
      Object.assign(window, { hidden })
      requestAnimationFrame(note)
    }
    note()
  })
  const hidden = () =>
    page.evaluate(() => (window as unknown as { hidden: boolean }).hidden)
  await page.goto('/track/1')
  await page.waitForLoadState('networkidle')
  expect(await hidden()).toBe(false)

  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toHaveCount(0)
  // The timeline loads with the track.
  await page.waitForLoadState('networkidle')
  await page
    .getByRole('button', { name: 'Open the player' })
    .filter({ visible: true })
    .click()
  await expect.poll(hidden).toBe(true)
  await expectSettled(page, '[data-enter]')
})

test('nothing plays with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await watch(page)
  await page.goto('/')
  await expect(page.locator('[data-component="Skeleton.Root"]')).toHaveCount(0)
  expect(await entered(page, 'Carousel.Item')).toBe(0)
})

test('the title of the next track comes word by word', async ({ page }) => {
  await page.goto('/track/1')
  const title = page.getByRole('dialog').getByRole('heading', { level: 1 })
  const first = (await title.textContent())?.trim()
  expect(await title.locator('span').count()).toBe(0)

  const next = page.getByRole('dialog').getByRole('button', { name: 'Next' })
  await expect(next).toBeEnabled()
  await next.click()
  await expect(title).not.toHaveText(first ?? '')
  await expect(title.locator('span')).toHaveCount(0)
  const second = (await title.textContent())?.trim()

  // Twice in a row: the last title wins.
  await next.click()
  await next.click()
  await expect(title).not.toHaveText(second ?? '')
  await expect(title.locator('span')).toHaveCount(0)
  await expect(title).toHaveCSS('opacity', '1')
})
