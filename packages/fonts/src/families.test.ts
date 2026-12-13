import { describe, expect, it } from 'bun:test'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { fontFaceCss } from './css'
import {
  type FontFamily,
  families,
  fontFaces,
  fontFile,
  fontPath,
  fontStack,
  geistMono,
  instrumentSans,
} from './families'

const root = join(import.meta.dir, '..')

/** Range of the `wght` axis in the `fvar` table of a TrueType file. */
const weightAxis = (path: string): [number, number] | undefined => {
  const bytes = readFileSync(path)
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const tables = view.getUint16(4)
  for (let index = 0; index < tables; index++) {
    const record = 12 + index * 16
    const tag = String.fromCharCode(
      ...[0, 1, 2, 3].map((byte) => view.getUint8(record + byte)),
    )
    if (tag !== 'fvar') continue
    const fvar = view.getUint32(record + 8)
    const axes = fvar + view.getUint16(fvar + 4)
    const count = view.getUint16(fvar + 8)
    const size = view.getUint16(fvar + 10)
    for (let axis = 0; axis < count; axis++) {
      const offset = axes + axis * size
      if (view.getUint32(offset) !== 0x77676874 /* wght */) continue
      return [
        view.getInt32(offset + 4) / 65536,
        view.getInt32(offset + 12) / 65536,
      ]
    }
  }
  return undefined
}

const allFaces = (family: FontFamily) => [
  ...fontFaces(family, { variable: false }),
  ...(family.variable ? fontFaces(family) : []),
]

describe.each(families.map((family) => [family.name, family] as const))(
  '%s files',
  (_, family) => {
    it('ships every declared face in woff2 and ttf', () => {
      for (const face of allFaces(family)) {
        for (const format of ['woff2', 'ttf'] as const) {
          expect(existsSync(join(root, fontPath(face, format)))).toBe(true)
        }
      }
    })

    it('ships its license and no undeclared file', () => {
      const declared = new Set(
        allFaces(family).flatMap((face) =>
          (['woff2', 'ttf'] as const).map((format) =>
            fontPath(face, format).split('/').at(-1),
          ),
        ),
      )
      const files = readdirSync(join(root, 'files', family.slug))
      expect(files).toContain('LICENSE.txt')
      expect(
        files.filter((file) => file !== 'LICENSE.txt' && !declared.has(file)),
      ).toEqual([])
    })

    it.if(!!family.variable)(
      'declares the weight axis of its variable files',
      () => {
        for (const face of fontFaces(family)) {
          expect(weightAxis(join(root, fontPath(face, 'ttf')))).toEqual([
            ...(family.variable?.weight ?? []),
          ] as [number, number])
        }
      },
    )
  },
)

describe('fontFaces', () => {
  it('returns one variable face per style', () => {
    expect(
      fontFaces(instrumentSans).map(({ file, style, weight }) => ({
        file,
        style,
        weight,
      })),
    ).toEqual([
      { file: 'InstrumentSans-Variable', style: 'normal', weight: [400, 700] },
      {
        file: 'InstrumentSans-VariableItalic',
        style: 'italic',
        weight: [400, 700],
      },
    ])
  })

  it('names the static faces after their weight and style', () => {
    const files = fontFaces(geistMono, { variable: false }).map(
      (face) => face.file,
    )
    expect(files).toHaveLength(18)
    expect(files).toContain('GeistMono-Regular')
    expect(files).toContain('GeistMono-Italic')
    expect(files).toContain('GeistMono-SemiBoldItalic')
  })

  it('throws for a family without variable faces', () => {
    const fixed = { ...instrumentSans, variable: undefined }
    expect(() => fontFaces(fixed)).toThrow(
      'Instrument Sans has no variable faces',
    )
    expect(fontFaces(fixed, { variable: false })).toHaveLength(8)
  })
})

describe('fontFile', () => {
  it('prefers the variable file', () => {
    expect(fontFile(instrumentSans)).toBe(
      'files/instrument-sans/InstrumentSans-Variable.woff2',
    )
    expect(
      fontFile(instrumentSans, { weight: 700, style: 'italic', format: 'ttf' }),
    ).toBe('files/instrument-sans/InstrumentSans-VariableItalic.ttf')
  })

  it('returns a static file on request', () => {
    expect(fontFile(geistMono, { weight: 500, variable: false })).toBe(
      'files/geist-mono/GeistMono-Medium.woff2',
    )
  })

  it('throws for a weight the family does not ship', () => {
    expect(() => fontFile(instrumentSans, { weight: 100 })).toThrow(
      'Instrument Sans has no normal face of weight 100',
    )
    expect(() =>
      fontFile(instrumentSans, { weight: 800, variable: false }),
    ).toThrow()
  })

  it('defaults to the static files when there is no variable font', () => {
    expect(fontFile({ ...instrumentSans, variable: undefined })).toBe(
      'files/instrument-sans/InstrumentSans-Regular.woff2',
    )
  })
})

describe('fontFaceCss', () => {
  it('writes one @font-face per face, with the weight range', () => {
    expect(fontFaceCss(fontFaces(instrumentSans).slice(0, 1))).toBe(
      [
        '@font-face {',
        '  font-family: "Instrument Sans";',
        '  src: url("../files/instrument-sans/InstrumentSans-Variable.woff2") format("woff2");',
        '  font-style: normal;',
        '  font-weight: 400 700;',
        '  font-display: swap;',
        '}',
      ].join('\n'),
    )
  })

  it('takes the base path and font-display', () => {
    const css = fontFaceCss(
      fontFaces(geistMono, { variable: false }).slice(0, 2),
      { base: '/fonts', display: 'optional' },
    )
    expect(css).toContain('url("/fonts/files/geist-mono/GeistMono-Thin.woff2")')
    expect(css).toContain('font-weight: 100;')
    expect(css).toContain('font-display: optional;')
    expect(css.match(/@font-face/g)).toHaveLength(2)
  })
})

describe('fontStack', () => {
  it('quotes the family and ends with its fallback', () => {
    expect(fontStack(geistMono)).toBe('"Geist Mono", monospace')
  })
})
