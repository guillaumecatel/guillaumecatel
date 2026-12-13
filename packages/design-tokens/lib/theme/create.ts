/**
 * Creates a theme from another one and a few settings, for the theme editor of
 * Storybook. A setting left as it is in the base theme changes no token, so
 * untouched settings give back the files of the base.
 */
import { FLUID_EXTENSION } from '../fluid'
import { type ColorValue, fitChroma } from './color'
import {
  aliasId,
  nodeAt,
  resolveTokens,
  type ThemeFiles,
  type TokenTree,
  tokensOf,
} from './tree'

/** Color a ramp is made from: its hue and the chroma of its strongest step. */
export interface RampColor {
  hue: number
  chroma: number
}

export interface Typeface {
  name: string
  fallback: 'sans-serif' | 'serif'
}

export const TITLE_WEIGHTS = ['regular', 'medium', 'semibold', 'bold'] as const
export const BORDER_WIDTHS = ['sm', 'md', 'lg'] as const

/** Themes whose spacing and control sizes serve as presets. */
export const RHYTHMS = {
  tight: 'mondrian',
  normal: 'bauhaus',
  airy: 'cherry-blossom',
} as const
/** Themes whose pace and easings serve as presets. */
export const PACES = {
  brisk: 'mondrian',
  normal: 'bauhaus',
  slow: 'cherry-blossom',
} as const

export type Rhythm = keyof typeof RHYTHMS
export type Pace = keyof typeof PACES

/** The presets a project can offer: those whose theme it has. */
export const presetsIn = <Name extends string>(
  presets: Record<Name, string>,
  themes: ThemeSources['themes'],
): Name[] =>
  (Object.keys(presets) as Name[]).filter((name) => presets[name] in themes)

export interface ThemeSettings {
  accent: RampColor
  neutral: RampColor
  /** Ink of the buttons, the navigation and the selected rows. */
  action: 'base' | 'neutral' | 'accent'
  text: Typeface
  titles: Typeface
  /** Typeface of the labels: badges, group titles, short metadata. */
  labels: Typeface
  titleWeight: (typeof TITLE_WEIGHTS)[number]
  /** Steps of the type scale added to every title. */
  titleScale: -1 | 0 | 1
  labelCase: 'uppercase' | 'none'
  /** Letter spacing of the labels, in `em`. */
  labelSpacing: number
  /** Corners in pixels; `full` makes pills. */
  controlRadius: number | 'full'
  surfaceRadius: number
  elementRadius: number
  borderWidth: (typeof BORDER_WIDTHS)[number]
  /** Width of the focus indicator in pixels, one more in high contrast. */
  focusWidth: number
  cardShadow: boolean
  /** `base` when the base theme matches no preset. */
  rhythm: Rhythm | 'base'
  pace: Pace | 'base'
}

/** What the themes are read with: every theme, and the primitives they alias. */
export interface ThemeSources {
  themes: Record<string, ThemeFiles>
  foundation: readonly TokenTree[]
}

const IDENTITY = 'identity.tokens.json'
const RHYTHM = 'rhythm.tokens.json'
const MOTION = 'motion.tokens.json'
const ROOT_FONT_SIZE = 16

const STACKS = {
  'sans-serif': [
    'ui-sans-serif',
    'system-ui',
    '-apple-system',
    'Segoe UI',
    'Roboto',
    'Helvetica Neue',
    'Arial',
    'sans-serif',
  ],
  serif: ['ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
}

/** Chroma of the neutral steps for a base without any tint, 1 at the peak. */
const NEUTRAL_PROFILE: Record<string, number> = {
  50: 0.65,
  100: 0.9,
  200: 1,
  300: 1,
  400: 0.9,
  500: 0.8,
  600: 0.65,
  700: 0.55,
  800: 0.45,
  900: 0.35,
  950: 0.2,
}

/**
 * Action inks read from the accent ramp, for each scheme. The steps are far
 * enough from each other to meet the contrast of the scheme with most hues.
 */
const ACCENT_ACTION: Record<string, Record<string, string>> = {
  light: {
    solid: 'brand.700',
    'solid-hover': 'brand.800',
    'solid-active': 'brand.900',
    'on-solid': 'white',
    subtle: 'brand.100',
    'subtle-hover': 'brand.200',
    fg: 'brand.800',
    border: 'brand.600',
  },
  'light-high': {
    solid: 'brand.800',
    'solid-hover': 'brand.900',
    'solid-active': 'brand.950',
    'on-solid': 'white',
    subtle: 'brand.50',
    'subtle-hover': 'brand.100',
    fg: 'brand.900',
    border: 'brand.900',
  },
  dark: {
    solid: 'brand.400',
    'solid-hover': 'brand.300',
    'solid-active': 'brand.200',
    'on-solid': 'neutral.950',
    subtle: 'brand.950',
    'subtle-hover': 'brand.900',
    fg: 'brand.300',
    border: 'brand.600',
  },
  'dark-high': {
    solid: 'brand.300',
    'solid-hover': 'brand.200',
    'solid-active': 'brand.100',
    'on-solid': 'neutral.950',
    subtle: 'brand.950',
    'subtle-hover': 'brand.900',
    fg: 'brand.200',
    border: 'brand.300',
  },
}

/** Action inks read from the neutral ramp, for each scheme. */
const NEUTRAL_ACTION: Record<string, Record<string, string>> = {
  light: {
    solid: 'neutral.950',
    'solid-hover': 'neutral.800',
    'solid-active': 'neutral.700',
    'on-solid': 'white',
    subtle: 'neutral.100',
    'subtle-hover': 'neutral.200',
    fg: 'neutral.900',
    border: 'neutral.500',
  },
  'light-high': {
    solid: 'neutral.950',
    'solid-hover': 'neutral.800',
    'solid-active': 'neutral.700',
    'on-solid': 'white',
    subtle: 'neutral.100',
    'subtle-hover': 'neutral.200',
    fg: 'neutral.950',
    border: 'neutral.950',
  },
  dark: {
    solid: 'neutral.50',
    'solid-hover': 'neutral.200',
    'solid-active': 'neutral.300',
    'on-solid': 'neutral.950',
    subtle: 'neutral.800',
    'subtle-hover': 'neutral.700',
    fg: 'neutral.100',
    border: 'neutral.500',
  },
  'dark-high': {
    solid: 'white',
    'solid-hover': 'neutral.200',
    'solid-active': 'neutral.300',
    'on-solid': 'neutral.950',
    subtle: 'neutral.900',
    'subtle-hover': 'neutral.800',
    fg: 'white',
    border: 'neutral.50',
  },
}

const round = (value: number, decimals: number) =>
  Number(value.toFixed(decimals))
const turn = (hue: number) => ((hue % 360) + 360) % 360
/** Distance between two hues, from 0 to 180. */
const hueGap = (a: number, b: number) => {
  const gap = Math.abs(turn(a) - turn(b))
  return Math.min(gap, 360 - gap)
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

const fileOf = (theme: ThemeFiles, file: string): TokenTree => {
  const tree = theme[file]
  if (!tree) throw new Error(`The theme has no ${file}`)
  return tree
}

/** Scheme files of a theme: `[file, tree]`. */
const schemeFiles = (theme: ThemeFiles) =>
  Object.entries(theme).filter(([file]) => file.includes('/'))

const components = (value: unknown) => (value as ColorValue).components

/** The strongest step of a ramp: the color the ramp is known by. */
function rampColor(identity: TokenTree, ramp: string): RampColor {
  const steps = tokensOf(nodeAt(identity, `palette.${ramp}`)).map((token) =>
    components(token.value),
  )
  return steps.reduce<RampColor>(
    (peak, [, chroma = 0, hue = 0]) =>
      chroma > peak.chroma ? { chroma, hue } : peak,
    { chroma: 0, hue: 0 },
  )
}

const presetOf = <Name extends string>(
  files: Record<Name, string>,
  themes: ThemeSources['themes'],
  file: string,
  tree: TokenTree,
): Name | 'base' =>
  (Object.keys(files) as Name[]).find((name) =>
    same(themes[files[name]]?.[file], tree),
  ) ?? 'base'

/** The settings that describe a theme. */
export function settingsOf(
  theme: ThemeFiles,
  { themes, foundation }: ThemeSources,
): ThemeSettings {
  const identity = fileOf(theme, IDENTITY)
  const resolve = resolveTokens([...foundation, identity])
  const pixels = (id: string) => {
    const { value, unit } = resolve(id) as { value: number; unit: string }
    return unit === 'rem' ? value * ROOT_FONT_SIZE : value
  }
  const step = (id: string) =>
    aliasId(nodeAt(identity, id).$value)?.split('.').at(-1)
  const typeface = (id: string): Typeface => {
    const stack = resolve(id) as string[]
    return {
      name: stack[0] ?? '',
      fallback: stack.at(-1) === 'serif' ? 'serif' : 'sans-serif',
    }
  }
  const shadow = resolve('surface.shadow') as { color: ColorValue }[]

  return {
    accent: rampColor(identity, 'brand'),
    neutral: rampColor(identity, 'neutral'),
    action: 'base',
    text: typeface('font-family.sans'),
    titles: typeface('font-family.display'),
    labels: typeface('font-family.label'),
    titleWeight: step('title.weight') as ThemeSettings['titleWeight'],
    titleScale: 0,
    labelCase: resolve('label.transform') as ThemeSettings['labelCase'],
    labelSpacing: (resolve('letter-spacing.wider') as { value: number }).value,
    controlRadius:
      step('control.radius') === 'full' ? 'full' : pixels('control.radius'),
    surfaceRadius: pixels('surface.radius'),
    elementRadius: pixels('element.radius'),
    borderWidth: step('surface.border-width') as ThemeSettings['borderWidth'],
    focusWidth: pixels('focus.width'),
    cardShadow: shadow.some(({ color }) => color.alpha !== 0),
    rhythm: presetOf(RHYTHMS, themes, RHYTHM, fileOf(theme, RHYTHM)),
    pace: presetOf(PACES, themes, MOTION, fileOf(theme, MOTION)),
  }
}

/** A color moved like its ramp: same lightness, other hue and intensity. */
function moveColor(
  color: ColorValue,
  from: RampColor,
  to: RampColor,
  profile = 0,
): ColorValue {
  const [lightness = 0, chroma = 0, hue = 0] = color.components
  const moved = turn(from.chroma ? hue + to.hue - from.hue : to.hue)
  const wanted = from.chroma
    ? (chroma / from.chroma) * to.chroma
    : profile * to.chroma
  // Rounded down: rounding up could leave the sRGB gamut.
  const fitted =
    Math.floor(fitChroma(lightness, wanted, moved) * 1000 + 1e-6) / 1000
  return {
    ...color,
    components: [lightness, fitted, fitted ? round(moved, 1) : 0],
  }
}

function moveRamp(
  identity: TokenTree,
  ramp: 'brand' | 'neutral',
  from: RampColor,
  to: RampColor,
) {
  const group = nodeAt(identity, `palette.${ramp}`)
  for (const { id } of tokensOf(group)) {
    const step = nodeAt(group, id)
    step.$value = moveColor(
      step.$value as ColorValue,
      from,
      to,
      NEUTRAL_PROFILE[id],
    )
    // The description of a step tells the color of the base theme.
    delete step.$description
  }
  group.$description =
    ramp === 'brand'
      ? 'Accent ramp.'
      : 'Neutral ramp: text, surfaces and borders.'
}

/** Hue gap above which a color is not a shade of the accent anymore. */
const SHADE_GAP = 60

/**
 * The schemes may hold colors that are in no ramp: tinted pages, titles and
 * shadows. They move with the ramp they are a shade of; a color of its own (the
 * blue of `mondrian`) stays.
 */
function moveSchemeColors(
  theme: ThemeFiles,
  from: ThemeSettings,
  to: ThemeSettings,
) {
  for (const [, tree] of schemeFiles(theme)) {
    for (const { id, value } of tokensOf(tree)) {
      if (aliasId(value)) continue
      const ground =
        id.startsWith('palette.ground.') && !/\.(heading|icon)$/.test(id)
      const ramp = ground ? 'neutral' : 'accent'
      const [, chroma = 0, hue = 0] = components(value)
      if (
        same(from[ramp], to[ramp]) ||
        chroma === 0 ||
        from[ramp].chroma === 0 ||
        hueGap(hue, from[ramp].hue) > SHADE_GAP
      )
        continue
      nodeAt(tree, id).$value = moveColor(
        value as ColorValue,
        from[ramp],
        to[ramp],
      )
    }
  }
}

function setAction(theme: ThemeFiles, action: 'neutral' | 'accent') {
  const inks = action === 'accent' ? ACCENT_ACTION : NEUTRAL_ACTION
  for (const [, tree] of schemeFiles(theme)) {
    const group = nodeAt(tree, 'palette.action')
    for (const scheme of Object.keys(group).filter((k) => !k.startsWith('$'))) {
      const [mode = scheme, contrast] = scheme.split('-')
      // Low contrast meets the same ratios as the standard one.
      const ink = inks[contrast === 'high' ? scheme : mode] ?? {}
      for (const [role, step] of Object.entries(ink)) {
        nodeAt(group, `${scheme}.${role}`).$value = `{palette.${step}}`
      }
      // The focus indicator is drawn in the ink of the actions.
      nodeAt(tree, `palette.accent.${scheme}.focus`).$value =
        `{palette.${ink.fg}}`
    }
  }
}

const literal = (pixels: number) => ({
  value: pixels / ROOT_FONT_SIZE,
  unit: 'rem',
})

/** The files of a new theme: those of the base with the settings applied. */
export function createTheme(
  base: ThemeFiles,
  settings: ThemeSettings,
  sources: ThemeSources,
): ThemeFiles {
  const theme = structuredClone(base)
  const from = settingsOf(base, sources)
  const changed = (...names: (keyof ThemeSettings)[]) =>
    names.some((name) => !same(settings[name], from[name]))
  const identity = fileOf(theme, IDENTITY)
  const set = (id: string, value: unknown) => {
    nodeAt(identity, id).$value = value
  }

  // Colors.
  if (changed('accent')) {
    moveRamp(identity, 'brand', from.accent, settings.accent)
  }
  if (changed('neutral')) {
    moveRamp(identity, 'neutral', from.neutral, settings.neutral)
  }
  if (changed('accent', 'neutral')) moveSchemeColors(theme, from, settings)
  if (settings.action !== 'base') setAction(theme, settings.action)

  // Typography.
  const stack = ({ name, fallback }: Typeface) => [name, ...STACKS[fallback]]
  if (changed('text')) set('font-family.sans', stack(settings.text))
  if (changed('labels')) set('font-family.label', stack(settings.labels))
  if (changed('titles')) {
    set('font-family.display', stack(settings.titles))
    nodeAt(identity, 'font-family.display').$description =
      'Headings and display text.'
  }
  if (changed('titleWeight')) {
    const weight = nodeAt(identity, 'title.weight')
    weight.$value = `{font-weight.${settings.titleWeight}}`
    weight.$description = 'Weight of every title: display and headings.'
  }
  if (changed('titleScale')) {
    shiftTitles(identity, settings.titleScale, sources.foundation)
  }
  if (changed('labelCase')) set('label.transform', settings.labelCase)
  if (changed('labelSpacing')) {
    set('letter-spacing.wider', { value: settings.labelSpacing, unit: 'em' })
    nodeAt(identity, 'letter-spacing.wider').$description =
      'Labels and overlines.'
  }

  // Shapes.
  if (changed('controlRadius')) {
    set(
      'control.radius',
      settings.controlRadius === 'full'
        ? '{radius.full}'
        : literal(settings.controlRadius),
    )
  }
  if (changed('surfaceRadius')) {
    set('surface.radius', literal(settings.surfaceRadius))
  }
  if (changed('elementRadius')) {
    set('element.radius', literal(settings.elementRadius))
    // Checkboxes and tooltips: a third, or they would look like circles.
    set('element.radius-sm', literal(Math.round(settings.elementRadius / 3)))
  }
  if (changed('borderWidth')) {
    set('control.border-width', `{border-width.${settings.borderWidth}}`)
    set('surface.border-width', `{border-width.${settings.borderWidth}}`)
  }
  if (changed('focusWidth')) {
    set('focus.width', { value: settings.focusWidth, unit: 'px' })
    set('focus.width-high', { value: settings.focusWidth + 1, unit: 'px' })
  }
  if (changed('cardShadow')) {
    const shadow = nodeAt(identity, 'surface.shadow')
    const alphas = settings.cardShadow ? [0.14, 0.12] : [0, 0]
    shadow.$value = (shadow.$value as { color: ColorValue }[]).map(
      (layer, index) => ({
        ...layer,
        color: { ...layer.color, alpha: alphas[index] ?? 0 },
      }),
    )
    shadow.$description = 'Shadow of the surfaces that sit on the page (cards).'
  }

  // Rhythm and motion.
  const preset = (file: string, name: string) => {
    const source = sources.themes[name]
    if (!source) throw new Error(`Unknown theme: ${name}`)
    theme[file] = structuredClone(fileOf(source, file))
  }
  if (changed('rhythm') && settings.rhythm !== 'base') {
    preset(RHYTHM, RHYTHMS[settings.rhythm])
  }
  if (changed('pace') && settings.pace !== 'base') {
    preset(MOTION, PACES[settings.pace])
  }
  return theme
}

/** Moves every title on the type scale, fluid minimums included. */
function shiftTitles(
  identity: TokenTree,
  steps: number,
  foundation: readonly TokenTree[],
) {
  const scale = foundation
    .flatMap((tree) => tokensOf(tree))
    .filter(({ id }) => id.startsWith('font-size.'))
    .map(({ id }) => id)
  const shift = (alias: unknown) => {
    const index = scale.indexOf(aliasId(alias) ?? '') + steps
    return `{${scale[Math.min(scale.length - 1, Math.max(0, index))]}}`
  }
  const sizes = nodeAt(identity, 'title.size')
  for (const { id } of tokensOf(sizes)) {
    const size = nodeAt(sizes, id)
    size.$value = shift(size.$value)
    const fluid = (size.$extensions as Record<string, { min: string }>)?.[
      FLUID_EXTENSION
    ]
    if (fluid) fluid.min = shift(fluid.min)
  }
}

const NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/

/** What is wrong with the name of a new theme, if anything. */
export function themeNameError(
  name: string,
  existing: readonly string[],
): 'empty' | 'format' | 'taken' | undefined {
  if (!name) return 'empty'
  if (!NAME.test(name)) return 'format'
  if (existing.includes(name)) return 'taken'
  return undefined
}

/** Context of the theme, to add to the `theme` modifier of the resolver. */
export const resolverContext = (name: string, theme: ThemeFiles) => ({
  [name]: Object.keys(theme).map((file) => ({
    $ref: `themes/${name}/${file}`,
  })),
})
