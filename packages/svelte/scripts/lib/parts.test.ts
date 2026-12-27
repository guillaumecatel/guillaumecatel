import { describe, expect, test } from 'bun:test'
import { readdirSync, readFileSync } from 'node:fs'
import { basename, dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Every part that renders an element names it after itself, as written in
 * the code (`data-component="MediaCard.Title"`), so the DOM tells which
 * component rendered what. Render-only parts (`Context`, roots without
 * element) have no element to name.
 */
const SRC = fileURLToPath(new URL('../../src', import.meta.url))

const svelteFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? svelteFiles(join(dir, entry.name))
      : entry.name.endsWith('.svelte')
        ? [join(dir, entry.name)]
        : [],
  )

const pascal = (name: string) =>
  name.replace(/(^|-)(\w)/g, (_, __, letter: string) => letter.toUpperCase())

/** `MediaCard.Title` for `src/media-card/Title.svelte`. */
const partName = (file: string) =>
  `${pascal(basename(dirname(file)))}.${basename(file, '.svelte')}`

/** The markup renders an element: it styles it or holds its ref. */
const rendersElement = (markup: string) =>
  /\bclass=|bind:(ref|this)\b/.test(markup)

describe('data-component', () => {
  const parts = svelteFiles(SRC)
    .map((file) => ({
      file: relative(SRC, file),
      name: partName(file),
      markup: readFileSync(file, 'utf8').split('</script>').at(-1) ?? '',
    }))
    .filter((part) => rendersElement(part.markup))

  test('every part that renders an element is named after itself', () => {
    const missing = parts
      .filter((part) => !part.markup.includes(`data-component="${part.name}"`))
      .map((part) => part.file)
    expect(missing).toEqual([])
  })

  // The style check and Tailwind read the recipes only: a class written here
  // would be neither checked nor generated.
  test('no part writes a class: it comes from its recipe', () => {
    const written = parts
      .filter((part) => /\bclass(=["']|=\{[^}]*["'`]|:)/.test(part.markup))
      .map((part) => part.file)
    expect(written).toEqual([])
  })

  test('the name comes before the props, so a wrapper can rename it', () => {
    const late = parts
      .filter(
        (part) =>
          part.markup.includes('{...props}') &&
          part.markup.indexOf('data-component') >
            part.markup.indexOf('{...props}'),
      )
      .map((part) => part.file)
    expect(late).toEqual([])
  })
})
