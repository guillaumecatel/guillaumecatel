import type { Palette, Rgb } from '../palettes'
import { easeInOut, easeOut, mix, mixRgb } from '../pixels'
import { BLUE } from '../skin'
import type { CreateArt } from '.'

interface Split {
  axis: 'x' | 'y'
  from: number
  to: number
  /** Progress from `from` to `to`, and how long it takes. */
  progress: number
  duration: number
  first: Node
  second: Node
}
interface Block {
  paint: number
  before: number
  progress: number
}
type Node = Split | Block
type Box = [x: number, y: number, width: number, height: number]

const LINE = 2
const paintsOf = (palette: Palette): Rgb[] => [
  palette.surface,
  palette.red,
  BLUE,
  palette.accent,
]

/** A painting whose lines keep looking for their place. */
export const mondrian: CreateArt = ({ width, height, still, random }) => {
  const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)] as T
  const splits: Split[] = []
  const blocks: Block[] = []

  // White most of the time, as on the paintings, and the colors in turn.
  let turn = Math.floor(random() * 3)
  const nextPaint = () => (random() < 0.55 ? 0 : 1 + (turn++ % 3))
  const ratio = () => 0.24 + random() * 0.52
  const build = ([, , w, h]: Box, depth: number): Node => {
    if (depth === 0 || (w < 20 && h < 20) || (depth < 3 && random() < 0.25)) {
      const paint = nextPaint()
      const block = { paint, before: paint, progress: 1 }
      blocks.push(block)
      return block
    }
    const axis = w > h * (0.7 + random() * 0.6) ? 'x' : 'y'
    const to = ratio()
    const split: Split = {
      axis,
      from: random() < 0.5 ? 0 : 1,
      to,
      progress: still ? 1 : 0,
      duration: 0.9 + (4 - depth) * 0.25,
      first: build(
        [0, 0, axis === 'x' ? w * to : w, axis === 'y' ? h * to : h],
        depth - 1,
      ),
      second: build(
        [
          0,
          0,
          axis === 'x' ? w * (1 - to) : w,
          axis === 'y' ? h * (1 - to) : h,
        ],
        depth - 1,
      ),
    }
    splits.push(split)
    return split
  }
  const tree = build([0, 0, width, height], 4)
  // The three primary colors are always there.
  for (const paint of [1, 2, 3]) {
    if (blocks.some((block) => block.paint === paint)) continue
    const block = pick(blocks.filter((b) => b.paint === 0))
    if (block) block.paint = block.before = paint
  }

  let time = 0
  let next = 3
  const repaint = (block: Block) => {
    if (block.progress < 1) return
    block.before = block.paint
    block.paint = block.paint ? 0 : 1 + (turn++ % 3)
    block.progress = 0
  }
  const visit = (
    node: Node,
    [x, y, w, h]: Box,
    leaf: (block: Block, box: Box) => void,
  ) => {
    if (!('axis' in node)) return leaf(node, [x, y, w, h])
    const at = mix(node.from, node.to, easeInOut(node.progress))
    const size = node.axis === 'x' ? w : h
    const first = Math.round((size - LINE) * at)
    const second = Math.max(0, size - LINE - first)
    if (node.axis === 'x') {
      visit(node.first, [x, y, first, h], leaf)
      visit(node.second, [x + first + LINE, y, second, h], leaf)
    } else {
      visit(node.first, [x, y, w, first], leaf)
      visit(node.second, [x, y + first + LINE, w, second], leaf)
    }
  }

  let touched: Block | undefined
  return {
    step(delta) {
      time += delta
      for (const split of splits) {
        split.progress = Math.min(1, split.progress + delta / split.duration)
      }
      for (const block of blocks) {
        block.progress = Math.min(1, block.progress + delta / 0.5)
      }
      if (time < next) return
      next = time + 1.1 + random()
      const split = pick(splits)
      if (split?.progress === 1) {
        split.from = split.to
        split.to = ratio()
        split.progress = 0
        split.duration = 1.2
      }
      if (random() < 0.4) repaint(pick(blocks))
    },
    touch(px, py) {
      visit(tree, [0, 0, width, height], (block, [x, y, w, h]) => {
        if (px < x || py < y || px >= x + w || py >= y + h) return
        if (block !== touched) repaint(block)
        touched = block
      })
    },
    draw(pixels, palette) {
      const paints = paintsOf(palette)
      const paint = (index: number) => paints[index] ?? palette.surface
      pixels.fill(palette.line)
      visit(tree, [0, 0, width, height], (block, box) => {
        pixels.rect(
          ...box,
          mixRgb(
            paint(block.before),
            paint(block.paint),
            easeOut(block.progress),
          ),
        )
      })
    },
  }
}
