/**
 * Drawing helpers: auto-layout frames and text whose every color, size, spacing
 * and radius is bound to a token variable or style, as the components use
 * them in the code. No raw value: a token change updates the layers.
 */

import { finalize } from './components/parts'
import {
  type Axes,
  type Combination,
  combinations,
  type Interaction,
  type Reaction,
  reactions,
  variantName,
} from './lib/variants'
import type { Library } from './tokens'

type Bindable = SceneNode & {
  setBoundVariable(field: VariableBindableNodeField, variable: Variable): void
}

export interface StackOptions {
  name: string
  direction?: 'HORIZONTAL' | 'VERTICAL'
  /** Cross-axis alignment. */
  align?: 'MIN' | 'CENTER' | 'MAX'
  /** Main-axis alignment. */
  justify?: 'MIN' | 'CENTER' | 'MAX' | 'SPACE_BETWEEN'
}

/** Gap between variants in a component set, and around them. */
const SET_GAP = 24

export class Draw {
  constructor(readonly lib: Library) {}

  /** Solid paint bound to a color token. */
  paint(id: string): SolidPaint {
    return figma.variables.setBoundVariableForPaint(
      { type: 'SOLID', color: { r: 0, g: 0, b: 0 } },
      'color',
      this.lib.variable(id),
    )
  }

  /** Fills the node with a color token; no token leaves it transparent. */
  fill(node: MinimalFillsMixin, id?: string): void {
    node.fills = id ? [this.paint(id)] : []
  }

  /** Inside stroke: its color and width tokens. */
  stroke(
    node: MinimalStrokesMixin & Bindable,
    id: string | undefined,
    widthId: string,
  ): void {
    node.strokes = id ? [this.paint(id)] : []
    node.strokeAlign = 'INSIDE'
    if (id) this.bind(node, 'strokeWeight', widthId)
  }

  /**
   * Inside border on some sides only (`border-b`, `border-s`): each side
   * named gets its width token, the others none.
   */
  border(
    node: FrameNode | ComponentNode,
    id: string,
    sides: Partial<Record<'top' | 'right' | 'bottom' | 'left', string>>,
  ): void {
    node.strokes = [this.paint(id)]
    node.strokeAlign = 'INSIDE'
    const fields = {
      top: 'strokeTopWeight',
      right: 'strokeRightWeight',
      bottom: 'strokeBottomWeight',
      left: 'strokeLeftWeight',
    } as const
    for (const [side, field] of Object.entries(fields)) {
      const width = sides[side as keyof typeof fields]
      if (width) this.bind(node, field, width)
      else node[field] = 0
    }
  }

  bind(node: Bindable, field: VariableBindableNodeField, id: string): void {
    node.setBoundVariable(field, this.lib.variable(id))
  }

  radius(node: Bindable, id: string): void {
    for (const corner of [
      'topLeftRadius',
      'topRightRadius',
      'bottomLeftRadius',
      'bottomRightRadius',
    ] as const) {
      this.bind(node, corner, id)
    }
  }

  padding(node: Bindable, { x, y }: { x?: string; y?: string }): void {
    if (x) {
      this.bind(node, 'paddingLeft', x)
      this.bind(node, 'paddingRight', x)
    }
    if (y) {
      this.bind(node, 'paddingTop', y)
      this.bind(node, 'paddingBottom', y)
    }
  }

  /** Square size: width and height bound to the same token. */
  size(node: Bindable, id: string): void {
    this.bind(node, 'width', id)
    this.bind(node, 'height', id)
  }

  /** Opacity of a disabled element. */
  disabled(node: Bindable): void {
    this.bind(node, 'opacity', 'opacity.disabled')
  }

  /**
   * Keyboard focus indicator: a ring of `focus-ring.width` in the focus ring
   * color. Figma has no outline offset: the ring touches the element.
   */
  focusRing(node: BlendMixin): void {
    const ring: DropShadowEffect = {
      type: 'DROP_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 1 },
      offset: { x: 0, y: 0 },
      radius: 0,
      spread: 2,
      visible: true,
      blendMode: 'NORMAL',
      showShadowBehindNode: false,
    }
    const colored = figma.variables.setBoundVariableForEffect(
      ring,
      'color',
      this.lib.variable('color.focus-ring'),
    )
    node.effects = [
      figma.variables.setBoundVariableForEffect(
        colored,
        'spread',
        this.lib.variable('focus-ring.width'),
      ),
    ]
  }

  async shadow(node: BlendMixin, id: string): Promise<void> {
    await node.setEffectStyleIdAsync(this.lib.effectStyle(id).id)
  }

  /** Auto-layout frame hugging its content, transparent. */
  stack<T extends FrameNode | ComponentNode>(
    node: T,
    {
      name,
      direction = 'HORIZONTAL',
      align = 'CENTER',
      justify = 'MIN',
    }: StackOptions,
  ): T {
    node.name = name
    node.layoutMode = direction
    node.primaryAxisSizingMode = 'AUTO'
    node.counterAxisSizingMode = 'AUTO'
    node.counterAxisAlignItems = align
    node.primaryAxisAlignItems = justify
    node.fills = []
    node.clipsContent = false
    return node
  }

  frame(options: StackOptions): FrameNode {
    return this.stack(figma.createFrame(), options)
  }

  component(options: StackOptions): ComponentNode {
    return this.stack(figma.createComponent(), options)
  }

  /** Text in a typography style and a color token. */
  async text(
    characters: string,
    { name, style, color }: { name: string; style: string; color: string },
  ): Promise<TextNode> {
    const text = figma.createText()
    text.name = name
    const textStyle = this.lib.textStyle(style)
    await figma.loadFontAsync(textStyle.fontName)
    await text.setTextStyleIdAsync(textStyle.id)
    text.characters = characters
    this.fill(text, color)
    return text
  }

  /** Prototype interactions: each variant changes to another on a trigger. */
  private async interactions(
    components: ComponentNode[],
    links: Reaction[],
  ): Promise<void> {
    for (const [index, component] of components.entries()) {
      const own = links.filter((link) => link.from === index)
      if (own.length === 0) continue
      await component.setReactionsAsync(
        own.map(({ to, trigger }) => ({
          trigger: { type: trigger },
          actions: [
            {
              type: 'NODE',
              destinationId: components[to]?.id ?? null,
              navigation: 'CHANGE_TO',
              transition: TRANSITION,
            },
          ],
        })),
      )
    }
  }

  /**
   * Component set of every combination of the axes, laid out in a grid: one
   * column per value of the last axis.
   */
  async variants<A extends Axes>(
    name: string,
    axes: A,
    make: (combination: Combination<A>) => Promise<ComponentNode>,
    { interactions = [] }: { interactions?: Interaction<A>[] } = {},
  ): Promise<ComponentSetNode> {
    const all = combinations(axes)
    const components: ComponentNode[] = []
    for (const combination of all) {
      const component = await make(combination)
      finalize(component)
      component.name = variantName(combination)
      components.push(component)
    }
    const set = figma.combineAsVariants(components, figma.currentPage)
    set.name = name

    const columns = Object.values(axes).at(-1)?.length ?? 1
    const cellWidth = Math.max(...components.map((c) => c.width))
    const cellHeight = Math.max(...components.map((c) => c.height))
    components.forEach((component, index) => {
      component.x = SET_GAP + (index % columns) * (cellWidth + SET_GAP)
      component.y =
        SET_GAP + Math.floor(index / columns) * (cellHeight + SET_GAP)
    })
    await this.interactions(components, reactions(all, interactions))

    const rows = Math.ceil(components.length / columns)
    set.resizeWithoutConstraints(
      SET_GAP + columns * (cellWidth + SET_GAP),
      SET_GAP + rows * (cellHeight + SET_GAP),
    )
    return set
  }
}

/** Smart animate, as fast as `duration.fast`. */
const TRANSITION: Transition = {
  type: 'SMART_ANIMATE',
  easing: { type: 'EASE_OUT' },
  duration: 0.12,
}

/** A layer of a nested instance belongs to another component's properties. */
function insideInstance(node: BaseNode, root: BaseNode): boolean {
  for (
    let parent = node.parent;
    parent && parent !== root;
    parent = parent.parent
  ) {
    if (parent.type === 'INSTANCE') return true
  }
  return false
}

/**
 * Adds a component property to a set and links it to the layers named `layer`
 * in every variant (not inside the nested instances).
 */
export function property(
  set: ComponentSetNode | ComponentNode,
  {
    name,
    type,
    value,
    layer,
  }: {
    name: string
    type: 'TEXT' | 'BOOLEAN' | 'INSTANCE_SWAP'
    value: string | boolean
    layer: string
  },
): string {
  const key = set.addComponentProperty(name, type, value)
  const field =
    type === 'TEXT'
      ? 'characters'
      : type === 'BOOLEAN'
        ? 'visible'
        : 'mainComponent'
  for (const node of set.findAll(
    (n) => n.name === layer && !insideInstance(n, set),
  )) {
    node.componentPropertyReferences = {
      ...node.componentPropertyReferences,
      [field]: key,
    }
  }
  return key
}
