import { expect, test } from '@playwright/test'

test('a public catalog copy survives offline and returns online', async ({
  page,
  context,
}) => {
  await context.addCookies([
    {
      name: 'member',
      value: encodeURIComponent(
        JSON.stringify({
          name: 'Private Person',
          email: 'private@example.test',
        }),
      ),
      url: 'http://127.0.0.1:47821',
    },
  ])
  await page.goto('/album/42')
  await expect(page.getByRole('heading', { name: 'Test Album' })).toBeVisible()
  await page.evaluate(() => navigator.serviceWorker.ready)
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const cache = await caches.open('tonal-public-pages-v1')
        return (await cache.match('/album/42'))?.text()
      }),
    )
    .toContain('Test Track')
  const copy = await page.evaluate(async () => {
    const cache = await caches.open('tonal-public-pages-v1')
    return (await cache.match('/album/42'))?.text()
  })
  expect(copy).not.toContain('Private Person')
  expect(copy).not.toContain('private@example.test')

  await context.setOffline(true)
  await page.reload()
  await expect(page.getByText('Offline copy')).toBeVisible()
  await expect(page.getByText('Test Track')).toBeVisible()

  await page.goto('/library')
  await expect(
    page.getByRole('heading', { name: 'You are offline' }),
  ).toBeVisible()
  await page.getByRole('link', { name: /Test Album/ }).click()
  await expect(page.getByText('Offline copy')).toBeVisible()

  await context.setOffline(false)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Test Album' })).toBeVisible()
  await expect(page.getByText('Offline copy')).not.toBeVisible()
})

// template:if locale:ar
test('the offline fallback follows the Arabic locale and direction', async ({
  page,
  context,
}) => {
  await page.goto('/ar/album/42')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const cache = await caches.open('tonal-public-pages-v1')
        return Boolean(await cache.match('/ar/album/42'))
      }),
    )
    .toBe(true)
  await context.setOffline(true)
  await page.goto('/ar/library')
  await expect(
    page.getByRole('heading', { name: 'أنت غير متصل بالإنترنت' }),
  ).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await page.getByRole('link', { name: /Test Album/ }).click()
  await expect(page.getByText('نسخة دون اتصال')).toBeVisible()
})
// template:end

for (const mode of ['unavailable', 'denied', 'success'] as const) {
  test(`copy link reports ${mode}`, async ({ page }) => {
    await page.addInitScript((clipboardMode) => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value:
          clipboardMode === 'unavailable'
            ? undefined
            : {
                writeText: async (value: string) => {
                  if (clipboardMode === 'denied') throw new Error('Denied')
                  localStorage.setItem('test-copied-link', value)
                },
              },
      })
    }, mode)
    await page.goto('/album/42')
    const more = page.getByRole('button', { name: 'More options' })
    await expect(
      more.locator('xpath=ancestor::astro-island'),
    ).not.toHaveAttribute('ssr', '')
    await more.click()
    await page.getByRole('menuitem', { name: 'Copy link' }).click()
    if (mode === 'success') {
      await expect(page.getByText('Link copied')).toBeVisible()
      expect(
        await page.evaluate(() => localStorage.getItem('test-copied-link')),
      ).toBe(page.url())
    } else {
      await expect(page.getByText('Could not copy the link')).toBeVisible()
      await expect(
        page.getByText('Link copied', { exact: true }),
      ).not.toBeVisible()
    }
  })
}
