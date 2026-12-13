import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'

import { Glob } from 'bun'

const SRC = new URL('..', import.meta.url).pathname
const MODULE =
  /@guillaumecatel\/svelte\/((?:components|layout|utilities)\/[a-z-]+)/g
const SOURCE =
  /@source "\.\.\/\.\.\/node_modules\/@guillaumecatel\/svelte\/src\/([a-z-/]+)";/g

/** The design system's modules imported by the app's files. */
const imported = () => {
  const modules = new Set<string>()
  for (const file of new Glob('**/*.{astro,svelte,ts}').scanSync(SRC)) {
    if (file.startsWith('messages/')) continue
    for (const [, module] of readFileSync(SRC + file, 'utf8').matchAll(
      MODULE,
    )) {
      modules.add(module)
    }
  }
  return [...modules].sort()
}

/** The modules Tailwind reads the classes of. */
const sourced = () => {
  const css = readFileSync(new URL('global.css', import.meta.url), 'utf8')
  return [...css.matchAll(SOURCE)]
    .map(([, path]) => path)
    .filter((path) => path !== 'recipes' && path !== 'utils')
    .sort()
}

describe('islands', () => {
  test('all start with the language of the page', () => {
    const islands = new Set<string>()
    for (const file of new Glob('**/*.astro').scanSync(SRC)) {
      const source = readFileSync(SRC + file, 'utf8')
      for (const [, name] of source.matchAll(
        /<([A-Z]\w+)(?=[^<>]*\sclient:)/g,
      )) {
        if (name) islands.add(name)
      }
    }
    expect(islands.size).toBeGreaterThan(10)
    const without = [...islands].filter(
      (name) =>
        !readFileSync(`${SRC}components/${name}.svelte`, 'utf8').includes(
          '<AppLocale>',
        ),
    )
    expect(without).toEqual([])
  })
})

describe('global.css', () => {
  test('reads the classes of every module the app imports, and no other', () => {
    expect(sourced()).toEqual(imported())
  })
})
