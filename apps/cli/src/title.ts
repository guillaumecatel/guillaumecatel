import type { Mode, Palette, Rgb } from './palettes'
import { clamp, mixRgb, type Pixels } from './pixels'
import { BLUE } from './skin'

/** The capitals of the name, eight pixels high. */
const GLYPHS: Record<string, string[]> = {
  A: [
    '.####.',
    '######',
    '##..##',
    '##..##',
    '######',
    '######',
    '##..##',
    '##..##',
  ],
  C: [
    '.####.',
    '######',
    '##..##',
    '##....',
    '##....',
    '##..##',
    '######',
    '.####.',
  ],
  E: ['#####', '#####', '##...', '####.', '####.', '##...', '#####', '#####'],
  G: [
    '.####.',
    '######',
    '##....',
    '##.###',
    '##.###',
    '##..##',
    '######',
    '.####.',
  ],
  I: ['##', '##', '##', '##', '##', '##', '##', '##'],
  L: ['##...', '##...', '##...', '##...', '##...', '##...', '#####', '#####'],
  M: [
    '##....##',
    '###..###',
    '########',
    '########',
    '##.##.##',
    '##....##',
    '##....##',
    '##....##',
  ],
  T: [
    '######',
    '######',
    '..##..',
    '..##..',
    '..##..',
    '..##..',
    '..##..',
    '..##..',
  ],
  U: [
    '##..##',
    '##..##',
    '##..##',
    '##..##',
    '##..##',
    '##..##',
    '######',
    '.####.',
  ],
}
const WORDS = ['GUILLAUME', 'CATEL']
const GLYPH_HEIGHT = 8
const LINE_HEIGHT = 10

const widthOf = (word: string) =>
  [...word].reduce(
    (sum, char) => sum + (GLYPHS[char]?.[0]?.length ?? 0) + 1,
    -1,
  )

export const TITLE_WIDTH = Math.max(...WORDS.map(widthOf))
export const TITLE_HEIGHT = LINE_HEIGHT * (WORDS.length - 1) + GLYPH_HEIGHT

/** How each theme paints a pixel of the name. */
const INKS: Record<string, (palette: Palette, y: number, mode: Mode) => Rgb> = {
  'cherry-blossom': (palette, y) =>
    mixRgb(palette.heading, palette.accent, y / (GLYPH_HEIGHT - 1)),
}
/** The counters of the letters, which Mondrian fills with color. */
const COUNTERS: Record<string, [x: number, y: number, w: number, h: number]> = {
  A: [2, 2, 2, 2],
  U: [2, 0, 2, 6],
  C: [2, 2, 2, 4],
}

const noise = (x: number, y: number) => {
  const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
  return value - Math.floor(value)
}

/**
 * Writes the name. `time`, in seconds, drives its entrance, then a glint of the
 * accent color which crosses it now and then.
 */
export function drawTitle(
  pixels: Pixels,
  theme: string,
  mode: Mode,
  palette: Palette,
  time: number,
) {
  const ink = INKS[theme] ?? ((p: Palette) => p.heading)
  pixels.fill(palette.canvas)
  const glint = ((time - 4) % 7) * 70 - 10
  let fills = 0

  WORDS.forEach((word, line) => {
    let left = 0
    const top = line * LINE_HEIGHT
    for (const char of word) {
      const glyph = GLYPHS[char] ?? []
      const counter = COUNTERS[char]
      if (theme === 'mondrian' && counter) {
        const [x, y, width, height] = counter
        const paints: Rgb[] = [palette.red, BLUE, palette.accent]
        const shown = clamp((time - 0.9 - fills * 0.12) * 5)
        const color = paints[fills++ % paints.length] ?? palette.red
        pixels.rect(left + x, top + y, width, Math.round(height * shown), color)
      }
      glyph.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
          if (row[x] !== '#') continue
          const at = left + x
          const shown = time * 75 - at - line * 14 - noise(at, top + y) * 14
          if (shown < 0) continue
          const distance = Math.abs(at + y - glint)
          const light =
            time > 4 ? clamp(1 - distance / 5) : clamp(1 - shown / 12)
          pixels.set(
            at,
            top + y,
            mixRgb(ink(palette, y, mode), glintOf(theme, palette), light),
          )
        }
      })
      left += (glyph[0]?.length ?? 0) + 1
    }
  })
}

const glintOf = (theme: string, palette: Palette) =>
  theme === 'cherry-blossom' ? palette.selected : palette.accent
