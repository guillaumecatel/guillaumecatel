import type { Palette, Role } from '../palettes'
import { clamp, easeInOut, easeOut } from '../pixels'
import type { CreateArt } from '.'

/** Shapes in a square from -1 to 1. */
const SHAPES: ((x: number, y: number) => boolean)[] = [
  // Quarter of a disc, twice: the one the tiles join into curves.
  (x, y) => Math.hypot(x + 1, y + 1) < 2,
  (x, y) => Math.hypot(x + 1, y + 1) < 2,
  // Half a disc
  (x, y) => x < 0 && Math.hypot(x, y) < 1,
  // Leaf
  (x, y) => Math.hypot(x + 1, y + 1) < 2 && Math.hypot(x - 1, y - 1) < 2,
  // Arches
  (x, y) => {
    const ring = Math.hypot(x + 1, y + 1) / 2
    return ring < 1 && Math.floor(ring * 5) % 2 === 0
  },
  // Disc
  (x, y) => Math.hypot(x, y) < 0.68,
  // Triangle
  (x, y) => x + y < 0,
  // Stripes
  (_, y) => Math.floor(((y + 1) / 2) * 5) % 2 === 0,
  // Ring
  (x, y) => {
    const distance = Math.hypot(x, y)
    return distance < 0.9 && distance > 0.45
  },
]
const PAIRS: [shape: Role, ground: Role][] = [
  ['accent', 'canvas'],
  ['heading', 'canvas'],
  ['accent', 'heading'],
  ['canvas', 'accent'],
  ['canvas', 'heading'],
  ['heading', 'line'],
  ['heading', 'accent'],
  ['line', 'canvas'],
]
const TURN = 0.75

/** Tiles of simple shapes which turn one after the other. */
export const bauhaus: CreateArt = ({ width, height, still, random }) => {
  const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)] as T
  const columns = Math.max(2, Math.round(width / 12))
  const rows = Math.max(1, Math.round(height / (width / columns)))
  const edge = (index: number, count: number, size: number) =>
    Math.round((index * size) / count)

  const tiles = Array.from({ length: columns * rows }, (_, index) => ({
    column: index % columns,
    row: Math.floor(index / columns),
    shape: pick(SHAPES),
    pair: pick(PAIRS),
    quarter: Math.floor(random() * 4),
    /** Progress of the turn in course, 1 at rest. */
    turn: 1,
  }))
  let time = still ? 10 : 0
  let next = 1.6

  return {
    step(delta) {
      time += delta
      for (const tile of tiles)
        tile.turn = Math.min(1, tile.turn + delta / TURN)
      if (time > next) {
        next = time + 0.35 + random() * 0.5
        const tile = pick(tiles)
        if (tile.turn === 1) {
          tile.turn = 0
          tile.quarter++
        }
      }
    },
    touch(x, y) {
      const tile = tiles.find(
        ({ column, row }) =>
          x < edge(column + 1, columns, width) &&
          y < edge(row + 1, rows, height),
      )
      if (tile?.turn === 1) {
        tile.turn = 0
        tile.quarter++
      }
    },
    draw(pixels, palette: Palette) {
      pixels.fill(palette.canvas)
      for (const { column, row, shape, pair, quarter, turn } of tiles) {
        const left = edge(column, columns, width)
        const top = edge(row, rows, height)
        const right = edge(column + 1, columns, width)
        const bottom = edge(row + 1, rows, height)
        // They come in along the diagonal.
        const shown = easeOut(clamp(time * 1.8 - (column + row) * 0.16))
        if (!shown) continue
        const [over, under] = pair
        pixels.shape(
          [left, top, right, bottom],
          palette[under],
          (_, y) => y - top < (bottom - top) * shown,
        )
        const angle = ((quarter - 1 + easeInOut(turn)) * Math.PI) / 2
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)
        pixels.shape([left, top, right, bottom], palette[over], (px, py) => {
          const x = ((px - left) / (right - left)) * 2 - 1
          const y = ((py - top) / (bottom - top)) * 2 - 1
          return (
            py - top < (bottom - top) * shown &&
            shape(x * cos + y * sin, y * cos - x * sin)
          )
        })
      }
    },
  }
}
