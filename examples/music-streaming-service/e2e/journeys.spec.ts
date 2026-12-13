import { expect, type Locator, type Page, test } from '@playwright/test'

/** The main journeys of a member: play, search, sign in. */
test.use({ serviceWorkers: 'block' })

/** Thirty seconds of silence, as long as Deezer's previews. */
const silence = () => {
  const rate = 8000
  const size = rate * 30
  const wav = Buffer.alloc(44 + size, 128)
  wav.write('RIFF', 0)
  wav.writeUInt32LE(36 + size, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20) // PCM
  wav.writeUInt16LE(1, 22) // Mono
  wav.writeUInt32LE(rate, 24)
  wav.writeUInt32LE(rate, 28)
  wav.writeUInt16LE(1, 32)
  wav.writeUInt16LE(8, 34) // Bits per sample
  wav.write('data', 36)
  wav.writeUInt32LE(size, 40)
  return wav
}

test.beforeEach(({ page }) =>
  page.route('https://audio.test/**', (route) =>
    route.fulfill({ contentType: 'audio/wav', body: silence() }),
  ),
)

/** Once its island runs: what is typed before goes to no one. */
const ready = async (locator: Locator) => {
  await expect
    .poll(() =>
      locator.evaluate((element) => !element.closest('astro-island[ssr]')),
    )
    .toBe(true)
  return locator
}

const audio = (page: Page) =>
  page.evaluate(() => {
    const element = document.querySelector('audio')
    return element && { paused: element.paused, src: element.currentSrc }
  })

const expectPlaying = (page: Page, track: number) =>
  expect
    .poll(() => audio(page))
    .toEqual({ paused: false, src: `https://audio.test/${track}.wav` })

test.describe('play', () => {
  test('an album plays, pauses, and goes on from page to page', async ({
    page,
  }) => {
    await page.goto('/album/42')
    const main = page.getByRole('main')
    const playAlbum = main.getByRole('button', { name: 'Play', exact: true })
    await (await ready(playAlbum)).click()
    await expectPlaying(page, 1)

    const player = page.getByRole('region', { name: 'Test Track' })
    await player.getByRole('button', { name: 'Next' }).click()
    await expectPlaying(page, 2)

    // The music goes on in the next page.
    await main.getByRole('link', { name: 'Test Artist' }).first().click()
    await expect(page).toHaveURL(/\/artist\/9$/)
    await expectPlaying(page, 2)

    await page
      .getByRole('region', { name: /Wonderfully/ })
      .getByRole('button', { name: 'Pause', exact: true })
      .click()
    await expect.poll(async () => (await audio(page))?.paused).toBe(true)
  })

  test('a track plays from its row, the rest of the list after it', async ({
    page,
  }) => {
    await page.goto('/playlist/70')
    const third = page
      .getByRole('main')
      .getByRole('button', { name: /^Play Wonderfully.* 2$/ })
    await (await ready(third)).click()
    await expectPlaying(page, 3)
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    await expectPlaying(page, 4)
  })
})

test.describe('search', () => {
  test('the header finds an album and opens it', async ({ page }) => {
    await page.goto('/')
    const field = page.getByRole('combobox', { name: 'Search' })
    await (await ready(field)).fill('test')
    await page.getByRole('option', { name: /^Test Album/ }).click()
    await expect(page).toHaveURL(/\/album\/42$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Test Album',
    )
  })

  test('the search page keeps its tab in the address', async ({ page }) => {
    await page.goto('/')
    const field = page.getByRole('combobox', { name: 'Search' })
    await (await ready(field)).fill('test')
    await field.press('Enter')
    await expect(page).toHaveURL(/\/search\?q=test$/)

    const albums = page.getByRole('tab', { name: 'Albums' })
    await (await ready(albums)).click()
    await expect(page).toHaveURL(/type=albums/)
    await page.reload()
    await expect(albums).toHaveAttribute('aria-selected', 'true')
    await expect(
      page.getByRole('tabpanel').getByRole('link', { name: 'Test Album' }),
    ).toBeVisible()
  })

  test('a phone searches from its own field', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 })
    await page.goto('/search')
    const field = page.getByRole('searchbox', { name: 'Search' })
    await (await ready(field)).fill('test')
    await field.press('Enter')
    await expect(page).toHaveURL(/\/search\?q=test$/)
    await expect(page.getByRole('tab', { name: 'All' })).toBeVisible()
  })
})

test.describe('sign in', () => {
  test('a member signs in, comes back to the page, and signs out', async ({
    page,
    context,
    baseURL,
  }) => {
    await context.addCookies([{ name: 'signed-out', value: '1', url: baseURL }])
    await page.goto('/album/42')
    await page.getByRole('link', { name: 'Log in' }).click()
    await expect(page).toHaveURL(/\/login/)

    const submit = page.getByRole('button', { name: 'Log in', exact: true })
    const email = page.getByRole('textbox', { name: 'Email' })
    const password = page.getByLabel('Password', { exact: true })

    // The errors, the first field with one focused.
    await (await ready(submit)).click()
    await expect(page.getByText('Fill in this field')).toHaveCount(2)
    await expect(email).toBeFocused()

    await email.fill('ada.lovelace@example.com')
    await password.fill('short')
    await submit.click()
    await expect(page.getByRole('alert')).toHaveText(
      'Incorrect email or password',
    )

    await password.fill('long enough')
    await submit.click()
    await expect(page).toHaveURL(/\/album\/42$/)
    const account = page.getByRole('button', { name: /^Account of Ada/ })
    await expect(account).toBeVisible()

    await (await ready(account)).click()
    await page.getByRole('menuitem', { name: 'Sign out' }).click()
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible()
  })

  test('a new member creates an account', async ({
    page,
    context,
    baseURL,
  }) => {
    await context.addCookies([{ name: 'signed-out', value: '1', url: baseURL }])
    await page.goto('/signup')
    const name = page.getByRole('textbox', { name: 'Name' })
    await (await ready(name)).fill('Ada Lovelace')
    await page.getByRole('textbox', { name: 'Email' }).fill('ada@example.com')
    await page.getByLabel('Password', { exact: true }).fill('long enough')
    await page.getByRole('checkbox').check({ force: true })
    await page.getByRole('button', { name: 'Create account' }).click()
    await expect(
      page.getByRole('button', { name: 'Account of Ada Lovelace' }),
    ).toBeVisible()
  })
})
