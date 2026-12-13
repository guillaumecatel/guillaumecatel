/**
 * Font families of this monorepo: the files live in
 * `files/<slug>/`, the stylesheets are generated into `dist/` from this
 * manifest, and the helpers below give their paths to other tools (Astro's
 * font API, p5's `loadFont`, a canvas, a PDF renderer…).
 *
 * Every family follows the same file naming convention, so adding one is a
 * matter of copying its files and declaring it here:
 *
 * - static faces: `<prefix>-<Weight>` and `<prefix>-<Weight>Italic`, the
 *   regular italic being `<prefix>-Italic` (`Geist-Bold`, `Geist-Italic`);
 * - variable faces: `<prefix>-Variable` and `<prefix>-VariableItalic`;
 * - each in `woff2` (web) and `ttf` (desktop, canvas, p5).
 */

export type FontStyle = 'normal' | 'italic'
export type FontFormat = 'woff2' | 'ttf'

/** Standard OpenType weight names, used in the file names. */
export const WEIGHT_NAMES = {
  100: 'Thin',
  200: 'ExtraLight',
  300: 'Light',
  400: 'Regular',
  500: 'Medium',
  600: 'SemiBold',
  700: 'Bold',
  800: 'ExtraBold',
  900: 'Black',
} as const

export type FontWeight = keyof typeof WEIGHT_NAMES

export interface FontFamily {
  /** CSS `font-family` name. */
  name: string
  /** Folder in `files/` and name of the stylesheets in `dist/`. */
  slug: string
  /** Start of every file name. */
  prefix: string
  /** Generic family closing the font stack. */
  fallback: 'sans-serif' | 'serif' | 'monospace' | 'cursive' | 'fantasy'
  /** License of the files (`files/<slug>/LICENSE.txt`). */
  license: string
  /** Styles shipped, for both the static and the variable faces. */
  styles: readonly FontStyle[]
  /** Weights of the static faces. */
  weights: readonly FontWeight[]
  /** Weight axis (`wght`) of the variable faces, if the family has some. */
  variable?: { weight: readonly [min: number, max: number] }
}

export interface FontFaceSource {
  family: FontFamily
  style: FontStyle
  /** A static weight, or the range of the variable axis. */
  weight: number | readonly [min: number, max: number]
  variable: boolean
  /** File name without extension, in `files/<slug>/`. */
  file: string
}

/** The typeface of the design system (`bauhaus` theme). */
export const instrumentSans = {
  name: 'Instrument Sans',
  slug: 'instrument-sans',
  prefix: 'InstrumentSans',
  fallback: 'sans-serif',
  license: 'SIL Open Font License 1.1',
  styles: ['normal', 'italic'],
  weights: [400, 500, 600, 700],
  variable: { weight: [400, 700] },
} as const satisfies FontFamily

/** The typeface of the `cherry-blossom` theme. */
export const geist = {
  name: 'Geist',
  slug: 'geist',
  prefix: 'Geist',
  fallback: 'sans-serif',
  license: 'SIL Open Font License 1.1',
  styles: ['normal', 'italic'],
  weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  variable: { weight: [100, 900] },
} as const satisfies FontFamily

export const hankenGrotesk = {
  name: 'Hanken Grotesk',
  slug: 'hanken-grotesk',
  prefix: 'HankenGrotesk',
  fallback: 'sans-serif',
  license: 'SIL Open Font License 1.1',
  styles: ['normal', 'italic'],
  weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  variable: { weight: [100, 900] },
} as const satisfies FontFamily

/** No italic: the browser slants the upright faces. */
export const bricolageGrotesque = {
  name: 'Bricolage Grotesque',
  slug: 'bricolage-grotesque',
  prefix: 'BricolageGrotesque',
  fallback: 'sans-serif',
  license: 'SIL Open Font License 1.1',
  styles: ['normal'],
  weights: [200, 300, 400, 500, 600, 700, 800],
  variable: { weight: [200, 800] },
} as const satisfies FontFamily

/** The titles of the `mondrian` theme. One weight, static files only. */
export const instrumentSerif = {
  name: 'Instrument Serif',
  slug: 'instrument-serif',
  prefix: 'InstrumentSerif',
  fallback: 'serif',
  license: 'SIL Open Font License 1.1',
  styles: ['normal', 'italic'],
  weights: [400],
} as const satisfies FontFamily

/** For code only. */
export const geistMono = {
  name: 'Geist Mono',
  slug: 'geist-mono',
  prefix: 'GeistMono',
  fallback: 'monospace',
  license: 'SIL Open Font License 1.1',
  styles: ['normal', 'italic'],
  weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  variable: { weight: [100, 900] },
} as const satisfies FontFamily

export const families: readonly FontFamily[] = [
  instrumentSans,
  geist,
  instrumentSerif,
  hankenGrotesk,
  bricolageGrotesque,
  geistMono,
]

const staticFile = (
  family: FontFamily,
  weight: FontWeight,
  style: FontStyle,
): string => {
  const name = WEIGHT_NAMES[weight]
  if (style === 'normal') return `${family.prefix}-${name}`
  return `${family.prefix}-${weight === 400 ? '' : name}Italic`
}

const variableFile = (family: FontFamily, style: FontStyle): string =>
  `${family.prefix}-Variable${style === 'italic' ? 'Italic' : ''}`

/**
 * Faces of a family: one per style on the variable axis (the default), or
 * one per weight and style.
 */
export const fontFaces = (
  family: FontFamily,
  { variable = true }: { variable?: boolean } = {},
): FontFaceSource[] => {
  if (variable) {
    if (!family.variable) {
      throw new Error(`${family.name} has no variable faces`)
    }
    const { weight } = family.variable
    return family.styles.map((style) => ({
      family,
      style,
      weight,
      variable: true,
      file: variableFile(family, style),
    }))
  }
  return family.weights.flatMap((weight) =>
    family.styles.map((style) => ({
      family,
      style,
      weight,
      variable: false,
      file: staticFile(family, weight, style),
    })),
  )
}

/** Path of a face file, relative to the package root. */
export const fontPath = (face: FontFaceSource, format: FontFormat): string =>
  `files/${face.family.slug}/${face.file}.${format}`

/**
 * Path of the file to load for a weight and style, relative to the package
 * root: the variable file when the family has one, else the static file of
 * that weight. For tools that load one file per face, such as p5:
 *
 * ```ts
 * import { fontFile, instrumentSans } from '@guillaumecatel/fonts'
 *
 * const url = import.meta.resolve(`@guillaumecatel/fonts/${fontFile(instrumentSans, { format: 'ttf' })}`)
 * ```
 */
export const fontFile = (
  family: FontFamily,
  {
    weight = 400,
    style = 'normal',
    format = 'woff2',
    variable = family.variable !== undefined,
  }: {
    weight?: FontWeight
    style?: FontStyle
    format?: FontFormat
    variable?: boolean
  } = {},
): string => {
  const face = fontFaces(family, { variable }).find(
    (candidate) =>
      candidate.style === style &&
      (Array.isArray(candidate.weight)
        ? candidate.weight[0] <= weight && weight <= candidate.weight[1]
        : candidate.weight === weight),
  )
  if (!face) {
    throw new Error(`${family.name} has no ${style} face of weight ${weight}`)
  }
  return fontPath(face, format)
}

/** CSS `font-family` value: the family, then its generic fallback. */
export const fontStack = (family: FontFamily): string =>
  `"${family.name}", ${family.fallback}`
