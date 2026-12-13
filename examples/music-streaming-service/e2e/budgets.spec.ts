import { createRequire } from 'node:module'

import { expect, type Page, test } from '@playwright/test'
import type { AxeResults } from 'axe-core'

import i18n from '../../../project.inlang/settings.json' with { type: 'json' }

/**
 * What a page may weigh, and what it owes to everyone: no accessibility
 * violation, and what search engines and link previews read. The weights are
 * just above the current ones, compressed, on a first visit: raise one on
 * purpose, with the reason in the commit.
 */
test.use({ serviceWorkers: 'block' })

const KB = 1000
const BUDGET = {
  document: 25 * KB,
  stylesheet: 35 * KB,
  script: 290 * KB,
  font: 100 * KB,
}
/** Layout shifts: under 0.1 is good (Core Web Vitals), none is the rule. */
const MAX_SHIFT = 0.02

const PAGES = [
  '/',
  '/album/42',
  '/artist/9',
  '/search?q=test',
  '/settings',
  '/login',
]
/** Those search engines list. */
const INDEXED = ['/', '/album/42', '/artist/9', '/playlist/70', '/track/1']

const layoutShift = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        let total = 0
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            total += (entry as PerformanceEntry & { value: number }).value
          }
        }).observe({ type: 'layout-shift', buffered: true })
        // The buffered entries come in the next task.
        setTimeout(() => resolve(total), 100)
      }),
  )

for (const path of PAGES) {
  test(`${path} holds in its budget`, async ({ page }) => {
    const weights: Record<string, number> = {}
    const measures: Promise<void>[] = []
    page.on('requestfinished', (request) => {
      measures.push(
        request.sizes().then(({ responseBodySize }) => {
          const type = request.resourceType()
          weights[type] = (weights[type] ?? 0) + responseBodySize
        }),
      )
    })
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    await Promise.all(measures)

    for (const [type, budget] of Object.entries(BUDGET)) {
      expect.soft(weights[type] ?? 0, type).toBeLessThanOrEqual(budget)
    }
    expect(await layoutShift(page)).toBeLessThanOrEqual(MAX_SHIFT)
  })

  for (const mode of ['light', 'dark'] as const) {
    test(`${path} has no accessibility violation, ${mode}`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme: mode, reducedMotion: 'reduce' })
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      await page.addScriptTag({
        path: createRequire(import.meta.url).resolve('axe-core/axe.min.js'),
      })
      const violations = await page.evaluate(async () => {
        const { axe } = window as unknown as {
          axe: { run: () => Promise<AxeResults> }
        }
        const results = await axe.run()
        return results.violations
          .flatMap(({ id, nodes }) =>
            nodes.map(({ target }) => `${id}: ${target.join(' ')}`),
          )
          .filter(
            // The initials of the member are a picture; the button is named
            // after the account, in full.
            (violation) =>
              !violation.startsWith('label-content-name-mismatch: #account-'),
          )
      })
      expect(violations).toEqual([])
    })
  }
}

for (const path of INDEXED) {
  test(`${path} tells search engines what it is`, async ({ page }) => {
    await page.goto(path)
    const content = (selector: string) =>
      page.locator(`head ${selector}`).first().getAttribute('content')

    expect((await page.title()).length).toBeGreaterThan(4)
    const description = (await content('meta[name="description"]')) ?? ''
    expect(description.length).toBeGreaterThan(20)
    expect(await content('meta[property="og:title"]')).toBeTruthy()
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0)
    await expect(page.locator('h1')).toHaveCount(1)

    const canonical = page.locator('link[rel="canonical"]')
    await expect(canonical).toHaveAttribute('href', new RegExp(`${path}$`))
    // Every language, and the default.
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(
      i18n.locales.length + 1,
    )
  })
}
