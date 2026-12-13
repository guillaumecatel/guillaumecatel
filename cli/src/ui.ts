import {
  BoxRenderable,
  type CliRenderer,
  createTextAttributes,
  InputRenderable,
  InputRenderableEvents,
  type Renderable,
  RGBA,
  TextRenderable,
} from '@opentui/core'

import type { Palette, Rgb, Role } from './palettes'

type Options<T extends new (...args: never[]) => unknown> =
  ConstructorParameters<T>[1]
/** A role of the palette, or a color of its own. */
type Ink = Role | Rgb
interface BoxProps
  extends Omit<
    Options<typeof BoxRenderable>,
    'backgroundColor' | 'borderColor' | 'titleColor'
  > {
  bg?: Ink
  line?: Ink
  titleInk?: Ink
  /** The left button was pressed. */
  onPress?: () => void
}
interface TextProps
  extends Omit<Options<typeof TextRenderable>, 'content' | 'bg'> {
  bold?: boolean
  bg?: Ink
}

const BOLD = createTextAttributes({ bold: true })

/** Builds nodes whose colors follow the palette on screen. */
export class Ui {
  private readonly painters = new Map<
    Renderable,
    (color: (ink: Ink) => RGBA) => void
  >()

  constructor(
    readonly renderer: CliRenderer,
    private palette: Palette,
  ) {}

  private color = (ink: Ink) =>
    RGBA.fromInts(...(typeof ink === 'string' ? this.palette[ink] : ink))

  private painted<T extends Renderable>(
    node: T,
    painter: (color: (ink: Ink) => RGBA) => void,
  ) {
    painter(this.color)
    this.painters.set(node, painter)
    return node
  }

  /** Gives every node the colors of a palette. */
  paint(palette: Palette) {
    this.palette = palette
    for (const [node, painter] of this.painters) {
      if (node.isDestroyed) this.painters.delete(node)
      else painter(this.color)
    }
  }

  box(
    { bg, line, titleInk, onPress, ...options }: BoxProps,
    ...children: (Renderable | false | undefined)[]
  ) {
    const node = new BoxRenderable(this.renderer, {
      flexShrink: 0,
      ...options,
      ...(onPress && {
        onMouseDown: (event) => {
          if (event.button === 0) onPress()
        },
        onMouseOver: () => this.renderer.setMousePointer('pointer'),
        onMouseOut: () => this.renderer.setMousePointer('default'),
      }),
    })
    for (const child of children) if (child) node.add(child)
    return this.painted(node, (color) => {
      if (bg) node.backgroundColor = color(bg)
      if (line) node.borderColor = node.focusedBorderColor = color(line)
      if (titleInk) node.titleColor = color(titleInk)
    })
  }

  row(...children: (Renderable | false | undefined)[]) {
    return this.box({ flexDirection: 'row' }, ...children)
  }

  text(
    content: string,
    ink: Ink = 'text',
    { bold, bg, ...options }: TextProps = {},
  ) {
    const node = new TextRenderable(this.renderer, {
      content,
      selectable: false,
      flexShrink: 0,
      ...(bold && { attributes: BOLD }),
      ...options,
    })
    return this.painted(node, (color) => {
      node.fg = color(ink)
      if (bg) node.bg = color(bg)
    })
  }

  gap(height = 1) {
    return this.box({ height })
  }

  spring() {
    return this.box({ flexGrow: 1 })
  }

  input(value: string, onInput: (value: string) => void) {
    const node = new InputRenderable(this.renderer, { value, flexGrow: 1 })
    node.cursorOffset = value.length
    node.on(InputRenderableEvents.INPUT, onInput)
    return this.painted(node, (color) => {
      node.textColor = color('text')
      node.focusedTextColor = color('text')
      node.backgroundColor = color('canvas')
      node.focusedBackgroundColor = color('canvas')
      node.cursorColor = color('action')
    })
  }
}
