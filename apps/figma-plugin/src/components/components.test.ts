/**
 * Builds every component against a fake Figma API and a library made of the
 * real tokens: a token, text style or effect style the components name but the
 * design tokens do not define fails here, not in Figma.
 */
import { beforeAll, describe, expect, test } from 'bun:test'

import { figmaTokens } from '@guillaumecatel/design-tokens/figma'

import { Draw } from '../draw'
import type { Library } from '../tokens'
import { COMPONENTS } from '.'

type Fake = Record<string, unknown> & {
  type: string
  name: string
  children: Fake[]
  parent: Fake | null
  bound: Record<string, string>
  properties: Record<string, { type: string; defaultValue: unknown }>
  appendChild(child: Fake): void
  findAll(predicate: (n: Fake) => boolean): Fake[]
}

let nextId = 0

function node(type: string, extra: Partial<Fake> = {}): Fake {
  const self: Fake = {
    id: `${++nextId}:0`,
    type,
    name: type,
    children: [],
    parent: null,
    bound: {},
    properties: {},
    width: 10,
    height: 10,
    x: 0,
    y: 0,
    visible: true,
    componentPropertyReferences: null,
    componentProperties: {},
    setBoundVariable(field: string, variable: { name: string }) {
      self.bound[field] = variable.name
    },
    appendChild(child: Fake) {
      if (child.parent) (child.remove as () => void)()
      child.parent = self
      self.children.push(child)
    },
    findAll(predicate: (n: Fake) => boolean): Fake[] {
      return self.children.flatMap((c) => [
        ...(predicate(c) ? [c] : []),
        ...c.findAll(predicate),
      ])
    },
    findChild(predicate: (n: Fake) => boolean) {
      return self.children.find(predicate) ?? null
    },
    resize(width: number, height: number) {
      self.width = width
      self.height = height
    },
    resizeWithoutConstraints(width: number, height: number) {
      self.width = width
      self.height = height
    },
    async setTextStyleIdAsync(id: string) {
      self.textStyleId = id
    },
    pluginData: {} as Record<string, string>,
    setPluginData(key: string, value: string) {
      ;(self.pluginData as Record<string, string>)[key] = value
    },
    getPluginData(key: string) {
      return (self.pluginData as Record<string, string>)[key] ?? ''
    },
    remove() {
      const siblings = self.parent?.children
      if (siblings) siblings.splice(siblings.indexOf(self), 1)
      self.parent = null
    },
    async setReactionsAsync(reactions: unknown[]) {
      self.reactions = reactions
    },
    async setEffectStyleIdAsync(id: string) {
      self.effectStyleId = id
    },
    get componentPropertyDefinitions() {
      return self.properties
    },
    createInstance() {
      const instance = node('INSTANCE', { mainComponent: self })
      for (const child of self.children) instance.appendChild(clone(child))
      instance.componentProperties = Object.fromEntries(
        Object.entries(
          (self.parent?.properties ?? {}) as Fake['properties'],
        ).map(([key, p]) => [key, { type: p.type, value: p.defaultValue }]),
      )
      return instance
    },
    setProperties(values: Record<string, unknown>) {
      for (const key of Object.keys(values)) {
        if (!(key in (self.componentProperties as object))) {
          throw new Error(`unknown property ${key}`)
        }
      }
    },
    addComponentProperty(name: string, type: string, defaultValue: unknown) {
      const key = `${name}#${++nextId}:0`
      self.properties[key] = { type, defaultValue }
      return key
    },
    ...extra,
  }
  return self
}

function clone(source: Fake): Fake {
  const copy = node(source.type, { name: source.name })
  for (const child of source.children) copy.appendChild(clone(child))
  return copy
}

function installFakeFigma() {
  const paint = (variable: { name: string }) => ({
    type: 'SOLID',
    boundVariables: { color: variable.name },
  })
  ;(globalThis as Record<string, unknown>).figma = {
    currentPage: node('PAGE'),
    createComponent: () => node('COMPONENT'),
    createFrame: () => node('FRAME'),
    createText: () => node('TEXT'),
    createEllipse: () => node('ELLIPSE'),
    createNodeFromSvg: () => {
      const frame = node('FRAME')
      frame.appendChild(node('VECTOR'))
      return frame
    },
    loadFontAsync: async () => {},
    combineAsVariants(components: Fake[]) {
      const set = node('COMPONENT_SET')
      for (const component of components) set.appendChild(component)
      return set
    },
    variables: {
      setBoundVariableForPaint: (_: unknown, __: string, v: { name: string }) =>
        paint(v),
      setBoundVariableForEffect: (effect: object) => effect,
    },
  }
}

/** A library backed by the generated tokens, failing on unknown names. */
function tokenLibrary(): Library {
  const variables = new Set(figmaTokens.variables.map((v) => v.id))
  const textStyles = new Set(figmaTokens.textStyles.map((s) => s.id))
  const effectStyles = new Set(figmaTokens.effectStyles.map((s) => s.id))
  const resolve = (id: string) => figmaTokens.styleAliases[id] ?? id
  const check = (set: Set<string>, id: string, kind: string) => {
    if (!set.has(id)) throw new Error(`unknown ${kind}: ${id}`)
    return { id, name: id, fontName: { family: 'Inter', style: 'Regular' } }
  }
  return {
    collection: () => ({}) as VariableCollection,
    mode: () => undefined,
    variable: (id) => check(variables, id, 'variable') as unknown as Variable,
    textStyle: (id) =>
      check(textStyles, resolve(id), 'text style') as unknown as TextStyle,
    effectStyle: (id) =>
      check(
        effectStyles,
        resolve(id),
        'effect style',
      ) as unknown as EffectStyle,
    refusedModes: [],
    warnings: [],
  }
}

describe('components', () => {
  const built = new Map<string, Fake>()

  beforeAll(async () => {
    installFakeFigma()
    const draw = new Draw(tokenLibrary())
    for (const definition of COMPONENTS) {
      const result = (await definition.build(
        draw,
        built as never,
      )) as unknown as Fake
      built.set(definition.name, result)
    }
  })

  test('are listed after their dependencies', () => {
    const order = COMPONENTS.map((c) => c.name)
    for (const definition of COMPONENTS) {
      for (const dependency of definition.dependencies ?? []) {
        expect(order.indexOf(dependency)).toBeLessThan(
          order.indexOf(definition.name),
        )
      }
    }
  })

  test.each(COMPONENTS.map((c) => c.name))(
    '%s builds with existing tokens only',
    (name) => {
      expect(built.get(name)).toBeDefined()
    },
  )

  test('a variant name lists every axis', () => {
    const button = built.get('Button')
    expect(button?.children).toHaveLength(4 * 3 * 3 * 5)
    expect(button?.children[0]?.name).toBe(
      'variant=solid, tone=action, size=sm, state=default',
    )
  })

  test('component properties are linked to their layers', () => {
    const button = built.get('Button') as Fake
    const labels = button.findAll(
      (n) => n.name === 'Label' && n.type === 'TEXT',
    )
    expect(labels.length).toBeGreaterThan(0)
    for (const text of labels) {
      expect(text.componentPropertyReferences).toHaveProperty('characters')
    }
  })

  test('layers inside nested instances are left to their own component', () => {
    const card = built.get('Card') as Fake
    const nested = card.findAll(
      (n) => n.name === 'Label' && n.parent?.type === 'INSTANCE',
    )
    expect(nested.length).toBeGreaterThan(0)
    for (const text of nested) {
      expect(text.componentPropertyReferences).toBeNull()
    }
  })

  test('variants react to the pointer in prototypes', () => {
    const button = built.get('Button') as Fake
    const byName = (name: string) =>
      button.children.find((c) => c.name === name) as Fake
    const base = 'variant=solid, tone=action, size=md'
    const reactions = byName(`${base}, state=default`).reactions as {
      trigger: { type: string }
      actions: { destinationId: string }[]
    }[]
    expect(reactions).toHaveLength(1)
    expect(reactions[0]?.trigger.type).toBe('ON_HOVER')
    expect(reactions[0]?.actions[0]?.destinationId).toBe(
      byName(`${base}, state=hover`).id as string,
    )
    expect(byName(`${base}, state=disabled`).reactions).toBeUndefined()
  })

  test('layoutGrow is 0 or 1, applied once the node is in its parent', () => {
    for (const node of built.values()) {
      for (const child of node.findAll(() => true)) {
        if (child.layoutGrow === undefined) continue
        expect([0, 1]).toContain(child.layoutGrow as number)
      }
    }
    const input = built.get('Input') as Fake
    const text = input.findAll((n) => n.name === 'Placeholder')[0]
    expect(text?.layoutGrow).toBe(1)
  })
})
