import { describe, expect, test } from 'bun:test'

import { instanceOf } from './parts'

const KEY = 'Day#1:0'

/** A component whose instance lists the properties `listed`. */
function cell(listed: string[], linked = true) {
  const layer = {
    type: 'TEXT',
    characters: '12',
    componentPropertyReferences: linked ? { characters: KEY } : null,
  }
  const set: Record<string, unknown> = {}
  const component = {
    type: 'COMPONENT',
    name: 'Date picker cell',
    componentPropertyDefinitions: { [KEY]: {} },
    createInstance: () => ({
      componentProperties: Object.fromEntries(listed.map((key) => [key, {}])),
      findAll: (match: (node: typeof layer) => boolean) =>
        [layer].filter(match),
      setProperties: (values: Record<string, unknown>) => {
        for (const key of Object.keys(values)) {
          if (!listed.includes(key)) throw new Error(`unknown property ${key}`)
        }
        Object.assign(set, values)
      },
    }),
  } as unknown as ComponentNode
  return { component, layer, set }
}

describe('instanceOf', () => {
  test('sets the properties the instance lists', () => {
    const { component, layer, set } = cell([KEY])
    instanceOf(component, {}, { Day: '7' })
    expect(set).toEqual({ [KEY]: '7' })
    expect(layer.characters).toBe('12')
  })

  test('writes in the layer when the instance does not list it yet', () => {
    const { component, layer } = cell([])
    instanceOf(component, {}, { Day: '7' })
    expect(layer.characters).toBe('7')
  })

  test('says so when no layer is linked either', () => {
    const { component } = cell([], false)
    expect(() => instanceOf(component, {}, { Day: '7' })).toThrow(
      'no layer is linked',
    )
  })
})
