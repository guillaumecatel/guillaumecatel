import { describe, expect, test } from 'bun:test'

import type { FigmaTokens } from '@guillaumecatel/design-tokens/figma'

import { syncTokens } from './tokens'

type Alias = { type: 'VARIABLE_ALIAS'; id: string }
type Value = string | number | Alias

/**
 * A file that stays from one run to the next. As in Figma, the fonts loaded do
 * not, and a variable that changes a text whose font is not loaded throws.
 */
function fakeFile(available: FontName[]) {
  let loaded = new Set<string>()
  let nextId = 0
  const collections: { id: string; name: string; modes: object[] }[] = []
  const variables = new Map<string, FakeVariable>()
  const styles: FakeStyle[] = []
  const name = (font: FontName) => `${font.family} ${font.style}`

  const resolve = (id: string): string | number | undefined => {
    const value = Object.values(variables.get(id)?.valuesByMode ?? {})[0]
    return typeof value === 'object' ? resolve(value.id) : value
  }
  const requireFonts = () => {
    const missing = styles.map((s) => name(s.fontName))
    const unloaded = missing.filter((font) => !loaded.has(font))
    if (unloaded.length > 0) {
      throw new Error(`in setValueForMode: unloaded font "${unloaded[0]}"`)
    }
  }

  class FakeVariable {
    id = `variable:${++nextId}`
    description = ''
    scopes = []
    valuesByMode: Record<string, Value> = {}
    constructor(
      public name: string,
      public variableCollectionId: string,
      public resolvedType: string,
    ) {}
    setVariableCodeSyntax() {}
    setValueForMode(mode: string, value: Value) {
      requireFonts()
      const before = this.valuesByMode
      this.valuesByMode = { ...before, [mode]: value }
      try {
        requireFonts()
      } catch (error) {
        this.valuesByMode = before
        throw error
      }
    }
  }

  class FakeStyle {
    id = `style:${++nextId}`
    name = ''
    bound: Record<string, string> = {}
    own: FontName = { family: 'Inter', style: 'Regular' }
    get fontName(): FontName {
      const family = this.bound.fontFamily && resolve(this.bound.fontFamily)
      const weight = this.bound.fontWeight && resolve(this.bound.fontWeight)
      return {
        family: family ? String(family) : this.own.family,
        style: weight
          ? weight === 500
            ? 'Medium'
            : 'Regular'
          : this.own.style,
      }
    }
    set fontName(font: FontName) {
      this.own = font
      this.bound = {}
    }
    setBoundVariable(field: string, variable: FakeVariable | null) {
      if (variable) this.bound[field] = variable.id
      else delete this.bound[field]
    }
  }

  const figma = {
    listAvailableFontsAsync: async () =>
      available.map((fontName) => ({ fontName })),
    loadFontAsync: async (font: FontName) => {
      if (!available.some((f) => name(f) === name(font))) {
        throw new Error('not found')
      }
      loaded.add(name(font))
    },
    getLocalTextStylesAsync: async () => styles,
    getLocalEffectStylesAsync: async () => [],
    createTextStyle: () => {
      const style = new FakeStyle()
      styles.push(style)
      return style
    },
    variables: {
      getLocalVariableCollectionsAsync: async () => collections,
      getLocalVariablesAsync: async () => [...variables.values()],
      createVariableCollection: (collection: string) => {
        const created = {
          id: `collection:${++nextId}`,
          name: collection,
          modes: [{ modeId: 'mode', name: 'Value' }],
        }
        collections.push(created)
        return created
      },
      createVariable: (
        id: string,
        collection: { id: string },
        type: string,
      ) => {
        const variable = new FakeVariable(id, collection.id, type)
        variables.set(variable.id, variable)
        return variable
      },
      createVariableAlias: ({ id }: { id: string }): Alias => ({
        type: 'VARIABLE_ALIAS',
        id,
      }),
    },
  }
  return {
    styles,
    /** Runs the plugin as Figma does: no font is loaded yet. */
    run: (tokens: FigmaTokens) => {
      loaded = new Set()
      ;(globalThis as Record<string, unknown>).figma = figma
      return syncTokens(tokens)
    },
    uninstall: (family: string) => {
      const kept = available.filter((font) => font.family !== family)
      available.splice(0, available.length, ...kept)
    },
  }
}

function tokensWith(family: string, weight: number): FigmaTokens {
  const variable = (
    id: string,
    type: 'STRING' | 'FLOAT',
    value: string | number,
  ) => ({
    id,
    name: id,
    description: '',
    collection: 'Primitives',
    type,
    values: { Value: { type, value } },
  })
  return {
    collections: [{ name: 'Primitives', modes: ['Value'] }],
    variables: [
      variable('family', 'STRING', family),
      variable('weight', 'FLOAT', weight),
    ],
    textStyles: [
      {
        id: 'title',
        name: 'title',
        description: '',
        fontFamily: { variable: 'family', value: family },
        fontSize: { value: 16 },
        fontWeight: { variable: 'weight', value: weight },
        letterSpacing: 0,
        lineHeight: 1,
        textCase: 'ORIGINAL',
      },
    ],
    effectStyles: [],
    styleAliases: {},
  } as unknown as FigmaTokens
}

const fonts = () =>
  ['Geist', 'Instrument Sans', 'Inter'].flatMap((family) =>
    ['Regular', 'Medium'].map((style) => ({ family, style })),
  )

describe('syncTokens', () => {
  test('runs again on a file whose text styles are bound to the fonts', async () => {
    const file = fakeFile(fonts())
    await file.run(tokensWith('Geist', 500))
    const { warnings } = await file.run(tokensWith('Geist', 500))
    expect(warnings).toEqual([])
    expect(file.styles).toHaveLength(1)
  })

  test('changes the family and the weight of a bound text style', async () => {
    const file = fakeFile(fonts())
    await file.run(tokensWith('Instrument Sans', 400))
    const { warnings } = await file.run(tokensWith('Geist', 500))
    expect(warnings).toEqual([])
    expect(file.styles[0]?.fontName).toEqual({
      family: 'Geist',
      style: 'Medium',
    })
  })

  test('reports a font of the file that is no longer installed', async () => {
    const file = fakeFile(fonts())
    await file.run(tokensWith('Geist', 500))
    file.uninstall('Geist')
    const { warnings } = await file.run(tokensWith('Geist', 500))
    expect(warnings.join('\n')).toContain('a font of the file is missing')
    expect(file.styles[0]?.fontName.family).toBe('Inter')
  })
})
