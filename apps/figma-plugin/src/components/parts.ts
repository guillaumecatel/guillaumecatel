/**
 * Parts shared by several components, as the recipes of
 * `packages/svelte/src/recipes` share them: the field box of the inputs,
 * the options of the lists, labels, and instances of built components.
 */
import type { Draw } from '../draw'

export const SIZES = ['sm', 'md', 'lg'] as const
export type Size = (typeof SIZES)[number]

/** States of a field box (`inputBase`). */
export const FIELD_STATES = [
  'default',
  'hover',
  'focus',
  'invalid',
  'disabled',
] as const
export type FieldState = (typeof FIELD_STATES)[number]

/** Text of a field box of each size (`input` recipe). */
export const BODY_STYLES: Record<Size, string> = {
  sm: 'typography.body.sm',
  md: 'typography.body.md',
  lg: 'typography.body.md',
}

/** Text of a control label or a button of each size. */
export const ACTION_STYLES: Record<Size, string> = {
  sm: 'typography.action.sm',
  md: 'typography.action.md',
  lg: 'typography.action.lg',
}

/** Default width of the controls that fill their container in the code. */
export const FIELD_WIDTH = 240

/** Border, background and text colors of a field box in a state. */
export function fieldColors(
  state: FieldState,
  placeholder = false,
): { border: string; borderWidth: string; bg: string; fg: string } {
  const border: Record<FieldState, string> = {
    default: 'color.control.border',
    hover: 'color.control.border-hover',
    focus: 'color.focus-ring',
    invalid: 'color.danger.solid',
    disabled: 'color.control.border',
  }
  return {
    border: border[state],
    borderWidth: state === 'focus' ? 'focus-ring.width' : 'input.border-width',
    bg: state === 'disabled' ? 'color.control.bg-disabled' : 'color.control.bg',
    fg:
      state === 'disabled'
        ? 'color.fg.disabled'
        : placeholder
          ? 'color.control.placeholder'
          : 'color.fg.default',
  }
}

/**
 * Styles `node` as a field box (`input` recipe): border, background, radius,
 * padding and gap of a size. `height: 'auto'` grows with the content (tags).
 */
export function fieldBox(
  draw: Draw,
  node: FrameNode | ComponentNode,
  {
    size,
    state,
    height = 'fixed',
    width = FIELD_WIDTH,
  }: {
    size: Size
    state: FieldState
    height?: 'fixed' | 'auto'
    width?: number
  },
): void {
  const colors = fieldColors(state)
  node.layoutMode = 'HORIZONTAL'
  node.counterAxisAlignItems = 'CENTER'
  node.primaryAxisSizingMode = 'FIXED'
  node.resize(width, node.height)
  draw.padding(node, { x: `input.padding-x.${size}` })
  draw.bind(node, 'itemSpacing', `input.gap.${size}`)
  draw.radius(node, 'input.radius')
  draw.fill(node, colors.bg)
  draw.stroke(node, colors.border, colors.borderWidth)
  if (height === 'fixed') {
    node.counterAxisSizingMode = 'FIXED'
    draw.bind(node, 'height', `input.height.${size}`)
  } else {
    node.counterAxisSizingMode = 'AUTO'
    node.layoutWrap = 'WRAP'
    draw.bind(node, 'counterAxisSpacing', `input.gap.${size}`)
    draw.padding(node, { y: 'space.2xs' })
    draw.bind(node, 'minHeight', `input.height.${size}`)
  }
}

const GROW = 'guillaumecatel:grow'

/**
 * Takes the free width of its auto-layout parent (text truncated). Figma only
 * accepts it on a child: it is applied by `finalize`, once the node is in its
 * parent.
 */
export function grow<T extends SceneNode>(node: T): T {
  node.setPluginData(GROW, '1')
  if (node.type === 'TEXT') node.textTruncation = 'ENDING'
  return node
}

/** Applies `grow` to the nodes of a built component. */
export function finalize(root: BaseNode & ChildrenMixin): void {
  for (const node of root.findAll((n) => n.getPluginData(GROW) === '1')) {
    const parent = node.parent
    if (parent && 'layoutMode' in parent && parent.layoutMode !== 'NONE') {
      ;(node as SceneNode & LayoutMixin).layoutGrow = 1
    }
  }
}

/** Text that wraps in the width of its parent. */
export function wrap(text: TextNode): TextNode {
  text.layoutSizingHorizontal = 'FILL'
  text.textAutoResize = 'HEIGHT'
  return text
}

/** Values of a variant, parsed from its name (`size=md, state=hover`). */
export function variantValues(name: string): Record<string, string> {
  return Object.fromEntries(
    name.split(', ').map((pair) => pair.split('=') as [string, string]),
  )
}

/**
 * The variant of a set matching `values` (missing axes take the first value),
 * or the component itself.
 */
export function variantOf(
  node: ComponentNode | ComponentSetNode,
  values: Record<string, string> = {},
): ComponentNode {
  if (node.type === 'COMPONENT') return node
  const variants = node.children.filter(
    (c): c is ComponentNode => c.type === 'COMPONENT',
  )
  const match = variants.find((variant) => {
    const own = variantValues(variant.name)
    return Object.entries(values).every(([axis, value]) => own[axis] === value)
  })
  if (!match) {
    throw new Error(`${node.name}: no variant ${JSON.stringify(values)}`)
  }
  return match
}

/**
 * Instance of a component variant, with component properties set by their
 * name (`{ Label: 'Save', 'Leading icon': true }`).
 */
export function instanceOf(
  node: ComponentNode | ComponentSetNode,
  values: Record<string, string> = {},
  properties: Record<string, string | boolean> = {},
): InstanceNode {
  const instance = variantOf(node, values).createInstance()
  const keys = Object.keys(instance.componentProperties)
  const update: Record<string, string | boolean> = {}
  for (const [name, value] of Object.entries(properties)) {
    const key = keys.find((k) => k.split('#')[0] === name)
    if (!key) {
      const known = keys.map((k) => k.split('#')[0]).join(', ') || 'none'
      throw new Error(
        `${node.name}: no "${name}" property (has: ${known}). Run "Regenerate components".`,
      )
    }
    update[key] = value
  }
  if (Object.keys(update).length > 0) instance.setProperties(update)
  return instance
}

/** Label of a field (`label` recipe). */
export function fieldLabel(draw: Draw, text: string, disabled = false) {
  return draw.text(text, {
    name: 'Label',
    style: 'typography.action.md',
    color: disabled ? 'color.fg.muted' : 'color.fg.default',
  })
}

/** Vertical stack of a field: label, control, messages (`field.gap`). */
export function fieldStack(draw: Draw, name: string): ComponentNode {
  const root = draw.component({ name, direction: 'VERTICAL', align: 'MIN' })
  draw.bind(root, 'itemSpacing', 'field.gap')
  return root
}
