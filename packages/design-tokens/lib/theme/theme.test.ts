import { describe, expect, test } from 'bun:test'
import { readdirSync, readFileSync } from 'node:fs'

import { contrastPairs } from '../../contrast.config'
import { foundation, schemes, themes } from '../../dist/sources.js'
import { resolver } from '../../dist/tokens.js'
import { contrastErrors, type TokenSet } from '../../scripts/lib/token-rules'
import { contrastRatio, fitChroma, linearRgb } from './color'
import {
  createTheme,
  resolverContext,
  settingsOf,
  type ThemeSettings,
  themeNameError,
} from './create'
import {
  contrastFailures,
  durationsOf,
  rampColors,
  themeVariables,
} from './preview'
import { formatJson, resolveTokens, type ThemeFiles, tokensOf } from './tree'

const sources = { themes, foundation }
const names = Object.keys(themes)

const theme = (name: string): ThemeFiles => {
  const files = themes[name]
  if (!files) throw new Error(`No theme ${name}`)
  return files
}
const create = (base: string, settings: Partial<ThemeSettings>) =>
  createTheme(
    theme(base),
    { ...settingsOf(theme(base), sources), ...settings },
    sources,
  )
const value = (files: ThemeFiles, id: string) =>
  resolveTokens([...foundation, ...Object.values(files)])(id)
const ids = (files: ThemeFiles) =>
  Object.values(files).flatMap((tree) => tokensOf(tree).map(({ id }) => id))
const variables = (base: string, files: ThemeFiles) =>
  themeVariables(theme(base), files, foundation)

describe('the settings of a theme', () => {
  test.each(names)('%s: untouched, they give back its files', (name) => {
    expect(create(name, {})).toEqual(theme(name))
    expect(variables(name, create(name, {}))).toEqual({})
  })

  test('are read from the tokens', () => {
    expect(settingsOf(theme('mondrian'), sources)).toEqual({
      accent: { hue: 92, chroma: 0.175 },
      neutral: { hue: 95, chroma: 0.009 },
      action: 'base',
      text: { name: 'Instrument Sans', fallback: 'sans-serif' },
      titles: { name: 'Instrument Serif', fallback: 'serif' },
      labels: { name: 'Instrument Sans', fallback: 'sans-serif' },
      titleWeight: 'regular',
      titleScale: 0,
      labelCase: 'uppercase',
      labelSpacing: 0.09,
      controlRadius: 0,
      surfaceRadius: 0,
      elementRadius: 0,
      borderWidth: 'sm',
      focusWidth: 3,
      cardShadow: false,
      rhythm: 'tight',
      pace: 'brisk',
    })
    const blossom = settingsOf(theme('cherry-blossom'), sources)
    expect(blossom.controlRadius).toBe('full')
    expect(blossom.surfaceRadius).toBe(20)
    expect(blossom.cardShadow).toBe(true)
  })

  test('never add nor remove a token', () => {
    for (const name of names) {
      const files = create(name, {
        accent: { hue: 250, chroma: 0.2 },
        neutral: { hue: 250, chroma: 0.02 },
        action: 'accent',
        titleScale: 1,
        rhythm: 'airy',
        pace: 'slow',
      })
      expect(ids(files)).toEqual(ids(theme(name)))
    }
  })
})

describe('colors', () => {
  test('a ramp keeps the lightness of the base and takes the hue', () => {
    const files = create('bauhaus', { accent: { hue: 250, chroma: 0.2 } })
    for (const step of [50, 400, 950]) {
      const id = `palette.brand.${step}`
      const [l, c, h] = (value(files, id) as { components: number[] })
        .components
      const [base] = (value(theme('bauhaus'), id) as { components: number[] })
        .components
      expect(l).toBe(base as number)
      expect(h).toBe(250)
      expect(c).toBeLessThanOrEqual(0.2)
    }
  })

  test('pure greys can be tinted', () => {
    const files = create('bauhaus', { neutral: { hue: 250, chroma: 0.02 } })
    expect(value(files, 'palette.neutral.200')).toMatchObject({
      components: [0.93, expect.any(Number), 250],
    })
  })

  test('a tinted theme can lose its tint', () => {
    const files = create('mondrian', { neutral: { hue: 95, chroma: 0 } })
    expect(value(files, 'palette.neutral.200')).toMatchObject({
      components: [0.915, 0, 0],
    })
  })

  test('shades of the accent follow it, other colors stay', () => {
    const accent = { hue: 145, chroma: 0.15 }
    const hue = (files: ThemeFiles, id: string) =>
      (value(files, id) as { components: number[] }).components[2]
    expect(
      hue(create('cherry-blossom', { accent }), 'palette.action.light.solid'),
    ).toBe(149)
    expect(
      hue(create('mondrian', { accent }), 'palette.action.light.solid'),
    ).toBe(262)
  })

  test('the generated colors are in the sRGB gamut', () => {
    for (let hue = 0; hue < 360; hue += 15) {
      const files = create('bauhaus', { accent: { hue, chroma: 0.3 } })
      for (const { value } of tokensOf(files['identity.tokens.json'] ?? {})) {
        if (typeof value !== 'object' || !('components' in (value as object)))
          continue
        for (const channel of linearRgb(value as never)) {
          expect(channel).toBeGreaterThan(-0.001)
          expect(channel).toBeLessThan(1.001)
        }
      }
    }
  })

  test('a chroma already in the gamut is kept', () => {
    expect(fitChroma(0.6, 0.05, 250)).toBe(0.05)
    expect(fitChroma(0.95, 0.3, 250)).toBeLessThan(0.05)
  })

  test('srgb colors are supported, other spaces are refused', () => {
    const white = { colorSpace: 'srgb', components: [1, 1, 1] }
    const black = { colorSpace: 'srgb', components: [0, 0, 0] }
    expect(contrastRatio(white, black)).toBeCloseTo(21)
    expect(() => linearRgb({ ...white, colorSpace: 'lab' })).toThrow()
  })
})

describe('contrast', () => {
  test.each(names)('%s: same verdict as the build', (name) => {
    expect(contrastFailures(theme(name), foundation, schemes)).toEqual([])
    for (const [scheme, tree] of Object.entries(schemes)) {
      const built = resolver.apply({
        theme: name,
        scheme,
      } as never) as unknown as TokenSet
      const resolve = resolveTokens([
        ...foundation,
        ...Object.values(theme(name)),
        tree,
      ])
      for (const { foreground, background } of contrastPairs) {
        for (const id of [foreground, background]) {
          expect(built[id]?.$value).toMatchObject(resolve(id) as object)
        }
      }
    }
  })

  test('failures carry their scheme and ratio, like the build', () => {
    const files = create('cherry-blossom', {
      accent: { hue: 110, chroma: 0.2 },
    })
    const broken = structuredClone(files)
    const light = broken['light/standard.tokens.json'] as never as {
      palette: { ground: { light: { fg: { $value: string } } } }
    }
    light.palette.ground.light.fg.$value = '{palette.neutral.300}'
    const failures = contrastFailures(broken, foundation, schemes)
    expect(failures).toContainEqual(
      expect.objectContaining({
        scheme: 'light',
        foreground: 'color.fg.default',
        background: 'color.bg.canvas',
        expected: 4.5,
      }),
    )
    const resolve = resolveTokens([
      ...foundation,
      ...Object.values(broken),
      schemes.light ?? {},
    ])
    const set = Object.fromEntries(
      contrastPairs
        .flatMap((pair) => [pair.foreground, pair.background])
        .map((id) => [id, { $value: resolve(id) }]),
    ) as TokenSet
    expect(failures.filter(({ scheme }) => scheme === 'light')).toHaveLength(
      contrastErrors(set, contrastPairs, 'light').length,
    )
  })

  test.each(['neutral', 'accent'] as const)(
    'the %s inks pass with every hue',
    (action) => {
      for (let hue = 0; hue < 360; hue += 30) {
        for (const base of names) {
          const failures = contrastFailures(
            create(base, { action, accent: { hue, chroma: 0.18 } }),
            foundation,
            schemes,
          ).filter(
            ({ foreground, background }) =>
              /action|focus/.test(foreground) || /action/.test(background),
          )
          expect({ base, hue, failures }).toEqual({ base, hue, failures: [] })
        }
      }
    },
  )
})

describe('typography and shapes', () => {
  test('typefaces keep their fallbacks, labels have their own', () => {
    const files = create('bauhaus', {
      labels: { name: 'Geist', fallback: 'sans-serif' },
      labelSpacing: 0.02,
      titles: { name: 'Instrument Serif', fallback: 'serif' },
      titleWeight: 'regular',
      labelCase: 'none',
    })
    expect(value(files, 'font-family.label')).toEqual(
      value(theme('cherry-blossom'), 'font-family.sans') as never,
    )
    expect(value(files, 'font-family.display')).toEqual(
      value(theme('mondrian'), 'font-family.display') as never,
    )
    expect(variables('bauhaus', files)).toMatchObject({
      '--ds-title-weight': 'var(--ds-font-weight-regular)',
      '--ds-label-transform': 'none',
      '--ds-letter-spacing-wider': '0.02em',
    })
  })

  test.each(names)('%s: titles move on the scale and stay fluid', (name) => {
    for (const titleScale of [-1, 1] as const) {
      const files = create(name, { titleScale })
      expect(variables(name, files)['--ds-title-size-display']).toMatch(
        /^clamp\(var\(--ds-font-size-\dxl\), calc\(/,
      )
    }
  })

  test('corners, lines, focus and shadow', () => {
    const files = create('bauhaus', {
      controlRadius: 6,
      surfaceRadius: 12,
      elementRadius: 9,
      borderWidth: 'md',
      focusWidth: 4,
      cardShadow: true,
    })
    expect(variables('bauhaus', files)).toEqual({
      '--ds-control-radius': '0.375rem',
      '--ds-control-border-width': 'var(--ds-border-width-md)',
      '--ds-element-radius': '0.5625rem',
      '--ds-element-radius-sm': '0.1875rem',
      '--ds-surface-radius': '0.75rem',
      '--ds-surface-border-width': 'var(--ds-border-width-md)',
      '--ds-surface-shadow':
        '0px 1px 2px 0px oklch(0.25 0.04 0 / 0.14), 0px 4px 10px -2px oklch(0.25 0.04 0 / 0.12)',
      '--ds-focus-width': '4px',
      '--ds-focus-width-high': '5px',
    })
    const pills = create('mondrian', { controlRadius: 'full' })
    expect(variables('mondrian', pills)).toEqual({
      '--ds-control-radius': 'var(--ds-radius-full)',
    })
  })

  test('rhythm and pace come from the theme of the preset', () => {
    const files = create('bauhaus', { rhythm: 'airy', pace: 'slow' })
    expect(files['rhythm.tokens.json']).toEqual(
      theme('cherry-blossom')['rhythm.tokens.json'] as never,
    )
    expect(durationsOf(files)).toEqual({
      instant: 80,
      fast: 180,
      normal: 300,
      slow: 450,
      long: 2000,
    })
    expect(variables('bauhaus', files)).toMatchObject({
      '--ds-motion-slow': '450ms',
      '--ds-easing-overshoot': 'cubic-bezier(0.34, 1.6, 0.64, 1)',
    })
  })
})

describe('export', () => {
  test('files are laid out like the sources', () => {
    const src = new URL('../../src/themes/', import.meta.url)
    const files = readdirSync(src, {
      recursive: true,
      encoding: 'utf8',
    }).filter((file) => file.endsWith('.json'))
    expect(files).toHaveLength(names.length * 9)
    for (const file of files) {
      const text = readFileSync(new URL(file, src), 'utf8')
      expect(formatJson(JSON.parse(text))).toBe(text)
    }
    expect(formatJson({ a: [], b: {} })).toBe('{\n  "a": [],\n  "b": {}\n}\n')
  })

  test('the resolver context lists the files like the other themes', () => {
    const resolverFile = JSON.parse(
      readFileSync(
        new URL('../../src/tokens.resolver.json', import.meta.url),
        'utf8',
      ),
    )
    expect(resolverContext('mondrian', theme('mondrian')).mondrian).toEqual(
      resolverFile.modifiers.theme.contexts.mondrian,
    )
  })

  test('the name is a new folder in kebab-case', () => {
    expect(themeNameError('my-theme', names)).toBeUndefined()
    expect(themeNameError('', names)).toBe('empty')
    expect(themeNameError('bauhaus', names)).toBe('taken')
    for (const name of ['My theme', '2b', 'a--b']) {
      expect(themeNameError(name, names)).toBe('format')
    }
  })
})

describe('CSS of the preview', () => {
  test('ramps, lightest first', () => {
    const ramp = rampColors(theme('bauhaus'), 'brand')
    expect(ramp).toHaveLength(11)
    expect(ramp[0]).toBe('oklch(0.985 0.032 129.9 / 1)')
  })

  test('srgb colors are written, unknown types are refused', () => {
    const variablesOf = (token: Record<string, unknown>) =>
      themeVariables({}, { 'identity.tokens.json': { token } }, [])
    expect(
      variablesOf({
        $type: 'color',
        $value: { colorSpace: 'srgb', components: [1, 0, 0] },
      }),
    ).toEqual({ '--ds-token': 'color(srgb 1 0 0 / 1)' })
    expect(() => variablesOf({ $type: 'gradient', $value: [] })).toThrow(
      'gradient',
    )
  })
})

test('unknown and circular aliases are refused', () => {
  const resolve = resolveTokens([
    { a: { $value: '{b}' }, b: { $value: '{a}' }, c: { $value: '{d}' } },
  ])
  expect(() => resolve('a')).toThrow('Circular')
  expect(() => resolve('c')).toThrow('Unknown')
})
