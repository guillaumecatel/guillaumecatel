import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { Glob } from 'bun'

const SRC = new URL('..', import.meta.url).pathname
const MODULE =
  /@guillaumecatel\/svelte\/((?:components|layout|utilities)\/[a-z-]+)/g
const SOURCE =
  /@source "\.\.\/\.\.\/node_modules\/@guillaumecatel\/recipes\/src\/([a-z-/]+)\.ts";/g
const RECIPE =
  /@guillaumecatel\/recipes\/((?:components|layout|utilities)\/[a-z-]+)/g
const LIBRARY = new URL(
  '../../node_modules/@guillaumecatel/svelte/src/',
  import.meta.url,
).pathname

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

/**
 * The recipes of these modules. A module without a look of its own (`locale`)
 * has none; one that wraps another (`inline` over `stack`) needs its recipe.
 */
const recipes = () => {
  const names = new Set<string>()
  const visit = (module: string) => {
    for (const file of new Glob('*.{svelte,ts}').scanSync(LIBRARY + module)) {
      const source = readFileSync(`${LIBRARY}${module}/${file}`, 'utf8')
      for (const [, name] of source.matchAll(RECIPE)) names.add(name)
      for (const [, sibling] of source.matchAll(/'\.\.\/([a-z-]+)\//g)) {
        visit(`${module.split('/')[0]}/${sibling}`)
      }
    }
  }
  for (const module of imported()) visit(module)
  return [...names].sort()
}

/** The recipes Tailwind reads the classes of. */
const sourced = () => {
  const css = readFileSync(new URL('global.css', import.meta.url), 'utf8')
  return [...css.matchAll(SOURCE)].map(([, path]) => path).sort()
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
  test('reads the recipe of every module the app imports, and no other', () => {
    expect(sourced()).toEqual(recipes())
  })

  test('leaves nothing for Tailwind to look for by itself', () => {
    // With its own search, a `@source` of one file reads its whole folder.
    const css = readFileSync(new URL('global.css', import.meta.url), 'utf8')
    expect(css).toContain('/tailwind.css" source(none);')
  })
})
