import { afterAll, describe, expect, test } from 'bun:test'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'

import {
  arkComponentsDir,
  availableComponents,
  generateComponent,
} from './svelte-component'

const COMPONENTS = join(import.meta.dir, '../../packages/svelte')
const arkDir = arkComponentsDir(COMPONENTS)
const tmp = mkdtempSync(join(tmpdir(), 'svelte-component-'))
afterAll(() => rmSync(tmp, { recursive: true, force: true }))

describe('availableComponents', () => {
  test('lists Ark UI components that are not wrapped yet', () => {
    const available = availableComponents(arkDir, join(COMPONENTS, 'src'))
    expect(available).not.toContain('collapsible')
    // Wrapped in a group of the library (src/utilities/portal).
    expect(available).not.toContain('portal')
    expect(available).toEqual([...available].sort())
    // Every Ark UI component is available to an empty library.
    const all = availableComponents(arkDir, tmp)
    expect(all).toContain('collapsible')
    expect(all.length).toBeGreaterThan(available.length)
  })
})

describe('generateComponent', () => {
  const srcDir = join(tmp, 'src')
  const recipesDir = join(tmp, 'recipes')
  const storiesDir = join(tmp, 'stories')
  mkdirSync(storiesDir, { recursive: true })
  const written = generateComponent({
    component: 'collapsible',
    description: 'Shows and hides content.',
    arkDir,
    srcDir,
    recipesDir,
    storiesDir,
  })
  const read = (path: string) => readFileSync(path, 'utf8')
  const dir = join(srcDir, 'components', 'collapsible')

  test('writes one wrapper per part, the recipe, context, index and story', () => {
    const names = written.map((path) => basename(path))
    for (const file of [
      'Root.svelte',
      'Trigger.svelte',
      'Content.svelte',
      'collapsible.ts',
      'context.ts',
      'index.ts',
      'Collapsible.stories.svelte',
    ]) {
      expect(names).toContain(file)
    }
    for (const path of written) expect(existsSync(path)).toBe(true)
  })

  test('the recipe has its name, a root slot and a size variant', () => {
    const styles = read(join(recipesDir, 'components', 'collapsible.ts'))
    expect(styles).toContain('export const collapsible = tv({')
    expect(styles).toContain("root: '',")
    expect(styles).toContain('trigger: ')
    expect(styles).toContain("defaultVariants: { size: 'md' }")
  })

  test('the index exposes every part and the root hook', () => {
    const index = read(join(dir, 'index.ts'))
    expect(index).toContain("export { default as Root } from './Root.svelte'")
    expect(index).toContain(
      "export { default as Trigger } from './Trigger.svelte'",
    )
    expect(index).toContain('useCollapsible')
  })

  test('wrappers forward ref and bindable state', () => {
    const root = read(join(dir, 'Root.svelte'))
    expect(root).toContain('ref = $bindable(null)')
    expect(root).toContain('bind:open')
    expect(root).toContain('setCollapsibleVariants')
    expect(root).toContain(
      "import { collapsible } from '@guillaumecatel/recipes/components/collapsible'",
    )
  })

  test('elements are named after their part, before the props', () => {
    const trigger = read(join(dir, 'Trigger.svelte'))
    expect(trigger).toContain('data-component="Collapsible.Trigger"')
    expect(trigger.indexOf('data-component')).toBeLessThan(
      trigger.indexOf('{...props}'),
    )
  })

  test('the story is titled and tested', () => {
    const story = read(join(storiesDir, 'Collapsible.stories.svelte'))
    expect(story).toContain("title: 'Components/Collapsible'")
    expect(story).toContain('Shows and hides content.')
    expect(story).toContain('play=')
  })
})
