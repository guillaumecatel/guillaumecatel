import { beforeEach, describe, expect, test } from 'bun:test'

import { instanceOf } from './components/parts'
import type { ComponentDefinition } from './components/types'
import type { Draw } from './draw'
import { drawComponents } from './generate'

let nextId = 0

/** A component with the properties it was drawn with. */
function component(name: string, properties: string[], complete = false) {
  const data: Record<string, string> = complete
    ? { 'first-commit:complete': '1' }
    : {}
  const self = {
    id: `node:${++nextId}`,
    type: 'COMPONENT',
    name,
    x: 0,
    y: 0,
    height: 10,
    findAll: () => [],
    componentPropertyDefinitions: Object.fromEntries(
      properties.map((property) => [`${property}#1:0`, {}]),
    ),
    getPluginData: (key: string) => data[key] ?? '',
    setPluginData: (key: string, value: string) => {
      data[key] = value
    },
    createInstance: () => ({
      setProperties: () => {},
    }),
    remove: () => {
      page.children = page.children.filter((child) => child !== self)
    },
  }
  return self
}

type Fake = ReturnType<typeof component>
const page = {
  children: [] as Fake[],
  appendChild: (node: Fake) => {
    page.children = [...page.children.filter((n) => n !== node), node]
  },
}

/** `Radio group` sets the label of a `Radio`, drawn here with `properties`. */
function definitions(properties: string[]): ComponentDefinition[] {
  const drawn = (name: string, own: string[]) => {
    const node = component(name, own)
    page.appendChild(node)
    return node as unknown as ComponentNode
  }
  return [
    {
      name: 'Radio',
      description: '',
      build: async () => drawn('Radio', properties),
    },
    {
      name: 'Radio group',
      description: '',
      build: async (_, built) => {
        const node = drawn('Radio group', [])
        instanceOf(built.get('Radio') as ComponentNode, {}, { Label: 'Free' })
        return node
      },
    },
  ]
}

const run = (properties: string[]) =>
  drawComponents(page as unknown as PageNode, {} as Draw, {
    definitions: definitions(properties),
    regenerate: false,
  })

describe('drawComponents', () => {
  beforeEach(() => {
    page.children = []
    ;(globalThis as Record<string, unknown>).figma = {
      loadAllPagesAsync: async () => {},
      root: { findAllWithCriteria: () => [] },
    }
  })

  test('keeps a component that has all another one needs', async () => {
    const radio = component('Radio', ['Label'], true)
    page.children = [radio]
    const { created, kept } = await run(['Label'])
    expect(kept).toEqual(['Radio'])
    expect(created).toEqual(['Radio group'])
    expect(page.children).toContain(radio)
  })

  test('draws again a component of an older version another one needs', async () => {
    page.children = [component('Radio', [], true)]
    const { created, kept } = await run(['Label'])
    expect(kept).toEqual([])
    expect(created).toEqual(['Radio', 'Radio group'])
    // One of each: neither the old one nor the failed try stays.
    expect(page.children.map((n) => n.name)).toEqual(['Radio', 'Radio group'])
  })

  test('stops when the new drawing lacks it too', async () => {
    page.children = [component('Radio', [], true)]
    await expect(run([])).rejects.toThrow('Radio group: Radio: no "Label"')
  })
})
