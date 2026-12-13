import { expect, type Page, test } from '@playwright/test'

/**
 * The pages in what the other tests do not see: the themes, the compact
 * density, right to left, and a phone (320px, the width of the reflow criterion
 * of WCAG 2.2, 1.4.10).
 */
const PAGES = [
  '/',
  '/album/42',
  '/playlist/70',
  '/artist/9',
  '/track/1',
  '/radio/50',
  '/search?q=test',
  '/library',
  '/library/liked',
  '/settings',
  '/login',
  '/signup',
]

const VARIANTS = [
  { theme: 'bauhaus', locale: 'fr', width: 320 },
  { theme: 'cherry-blossom', locale: 'en', width: 320 },
  { theme: 'mondrian', locale: 'ar', width: 320, density: 'compact' },
  { theme: 'mondrian', locale: 'en', width: 768 },
  { theme: 'cherry-blossom', locale: 'ar', width: 1280 },
]

/**
 * The controls out of the screen, by name. Those of a scroll area (a shelf,
 * tabs) can be scrolled to, and a title cut by an ellipsis is meant to be.
 */
const outOfScreen = (page: Page) =>
  page.evaluate(() => {
    const reachable = (element: Element): boolean => {
      for (let at = element.parentElement; at; at = at.parentElement) {
        // The page itself must not scroll sideways.
        if (at.matches('main, body')) return false
        const { overflowX, textOverflow } = getComputedStyle(at)
        if (textOverflow === 'ellipsis') return !isOut(at) || reachable(at)
        if (/auto|scroll/.test(overflowX)) return !isOut(at)
      }
      return false
    }
    const isOut = (element: Element) => {
      const { left, right } = element.getBoundingClientRect()
      return left < -1 || right > window.innerWidth + 1
    }
    const controls = document.querySelectorAll(
      'a, button, input:not([type="hidden"]), [role="separator"], label',
    )
    return [...controls]
      .filter((element) => {
        const { width, height } = element.getBoundingClientRect()
        // Up to 2px: what is only for screen readers.
        const seen =
          width > 2 &&
          height > 2 &&
          element.checkVisibility({ visibilityProperty: true })
        return seen && isOut(element) && !reachable(element)
      })
      .map((element) => {
        const name =
          element.getAttribute('aria-label') ?? element.textContent?.trim()
        return `${element.tagName.toLowerCase()} "${name}"`
      })
  })

for (const { theme, locale, width, density } of VARIANTS) {
  test.describe(`${theme}, ${locale}, ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, serviceWorkers: 'block' })

    for (const path of PAGES) {
      test(path, async ({ page, context, baseURL }) => {
        const preferences = [`theme:${theme}`, density && `density:${density}`]
        await context.addCookies([
          {
            name: 'preferences',
            value: preferences.filter(Boolean).join(','),
            url: baseURL,
          },
        ])
        await page.goto(locale === 'en' ? path : `/${locale}${path}`)
        await page.waitForLoadState('networkidle')

        const html = page.locator('html')
        await expect(html).toHaveAttribute('lang', locale)
        await expect(html).toHaveAttribute(
          'dir',
          locale === 'ar' ? 'rtl' : 'ltr',
        )
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
        expect(await outOfScreen(page)).toEqual([])
        const overflow = await page.evaluate(() =>
          [document.documentElement, ...document.querySelectorAll('main')].map(
            ({ scrollWidth, clientWidth }) => scrollWidth - clientWidth,
          ),
        )
        expect(Math.max(...overflow)).toBeLessThanOrEqual(0)
      })
    }
  })
}
