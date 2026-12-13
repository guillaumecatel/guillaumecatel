import { afterEach, describe, expect, test } from 'bun:test'
import {
  createTestRenderer,
  type TestRendererSetup,
} from '@opentui/core/testing'

import { App, type AppOptions } from './app'
import { LANGUAGES } from './messages'
import { home } from './screens/home'
import { THEMES } from './skin'

// The form starts with the author of Git, which a CI machine does not have.
Object.assign(process.env, {
  GIT_CONFIG_COUNT: '2',
  GIT_CONFIG_KEY_0: 'user.name',
  GIT_CONFIG_VALUE_0: 'Ada Lovelace',
  GIT_CONFIG_KEY_1: 'user.email',
  GIT_CONFIG_VALUE_1: 'ada@example.com',
})

let setup: TestRendererSetup
afterEach(() => setup.renderer.destroy())

const start = async (
  [width, height]: [number, number],
  options: Partial<AppOptions> = {},
) => {
  setup = await createTestRenderer({ width, height })
  const app = new App(setup.renderer, {
    language: 'en',
    theme: 'bauhaus',
    mode: 'dark',
    motion: false,
    ...options,
  })
  app.go(home(app))
  await setup.renderOnce()
  return app
}
const frame = async () => {
  await setup.renderOnce()
  return setup.captureCharFrame()
}
const { en, fr } = LANGUAGES

describe('home', () => {
  const sizes: [number, number][] = [
    [60, 20],
    [80, 24],
    [100, 30],
    [130, 40],
    [220, 60],
  ]
  for (const language of ['en', 'fr'] as const) {
    test.each(sizes)(
      `shows the menu in ${language} at %i × %i`,
      async (width, height) => {
        await start([width, height], { language })
        const m = LANGUAGES[language]
        const text = await frame()
        for (const label of [m.portfolio, m.project, m.resume, m.contact]) {
          expect(text).toContain(label)
        }
        expect(text).toContain(m.key_quit)
        expect(text).toContain(m.key_language)
      },
    )
  }

  test('says when the terminal is too small', async () => {
    await start([50, 12])
    expect(await frame()).toContain('too small')
  })

  test('changes the mode and the language with a key', async () => {
    const app = await start([130, 40])
    await setup.mockInput.typeText('d')
    expect(app.skin.mode).toBe('light')
    await setup.mockInput.typeText('l')
    expect(await frame()).toContain(fr.question)
  })

  test('moves with the arrows, around the list', async () => {
    await start([130, 40])
    setup.mockInput.pressArrow('up')
    const line = (await frame()).split('\n').find((row) => row.includes('→'))
    expect(line).toBeDefined()
    expect(await frame()).toMatch(new RegExp(`${en.contact_hint}.*→`))
  })
})

describe('pictures', () => {
  test.each(THEMES)('%s moves on, and gives way to another', async (theme) => {
    const app = await start([130, 40], { theme, motion: true })
    for (let n = 0; n < 300; n++) app.step(1 / 30)
    app.wear(THEMES.find((name) => name !== theme) ?? theme)
    for (let n = 0; n < 60; n++) app.step(1 / 30)
    expect(app.skin.changing).toBe(false)
    expect(await frame()).toContain(en.welcome)
  })
})

describe('project', () => {
  test('previews the themes, and gives the card its own back', async () => {
    const app = await start([130, 40])
    setup.mockInput.pressArrow('down')
    for (let n = 0; n < 7; n++) {
      setup.mockInput.pressEnter()
      await Bun.sleep(20)
    }
    const text = await setup.waitForFrame((value) => value.includes('Mondrian'))
    expect(text).toContain(en.ask_themes)
    setup.mockInput.pressArrow('up')
    expect(app.skin.theme).toBe('mondrian')
    for (let n = 0; n < 3; n++) {
      setup.mockInput.pressEscape()
      await Bun.sleep(80)
    }
    expect(app.skin.theme).toBe('bauhaus')
    expect(await frame()).toContain(en.question)
  })

  test('keeps letters for the fields, and checks them', async () => {
    const app = await start([130, 40])
    setup.mockInput.pressArrow('down')
    setup.mockInput.pressEnter()
    await setup.renderOnce()
    await setup.mockInput.typeText('-tQ')
    expect(app.skin.theme).toBe('bauhaus')
    const text = await frame()
    expect(text).toContain('my-project-tQ')
    // The folder and the scope follow.
    expect(text).toContain('./my-project-tQ')
    expect(text).toContain('@my-project-tQ')
    for (let n = 0; n < 3; n++) setup.mockInput.pressEnter()
    await Bun.sleep(20)
    expect(await frame()).toContain(en.error_name)
  })
})
