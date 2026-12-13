/**
 * Checkbox: `checkbox/styles.ts` of `@guillaumecatel/svelte`.
 */
import type { Draw } from '../draw'
import { property } from '../draw'
import type { ComponentDefinition } from './types'

export const CHECKBOX_AXES = {
  checked: ['false', 'true', 'indeterminate'],
  size: ['sm', 'md', 'lg'],
  state: ['default', 'hover', 'focus', 'invalid', 'disabled'],
} as const

type Checked = (typeof CHECKBOX_AXES.checked)[number]
type State = (typeof CHECKBOX_AXES.state)[number]

const LABEL_STYLES = {
  sm: 'typography.action.sm',
  md: 'typography.action.md',
  lg: 'typography.action.lg',
} as const

/** Check and dash, on a 16px grid (scaled to the control). */
const MARKS: Record<Exclude<Checked, 'false'>, string> = {
  true: 'M 3.5 8.5 L 6.5 11.5 L 12.5 4.5',
  indeterminate: 'M 4 8 L 12 8',
}

/** Control colors of a checked value in a state. */
export function checkboxColors(
  checked: Checked,
  state: State,
): { bg: string; border?: string; mark: string } {
  if (state === 'disabled') {
    return {
      bg: 'color.control.bg-disabled',
      border: 'color.control.border',
      mark: 'color.fg.disabled',
    }
  }
  if (checked !== 'false') {
    return {
      bg: 'checkbox.bg-checked',
      border: 'checkbox.border-checked',
      mark: 'checkbox.fg-checked',
    }
  }
  return {
    bg: 'color.control.bg',
    border:
      state === 'invalid'
        ? 'color.danger.solid'
        : state === 'hover'
          ? 'color.control.border-hover'
          : 'color.control.border',
    mark: 'checkbox.fg-checked',
  }
}

/** Indicator drawn on a 16px grid; its shape scales with the control. */
function mark(draw: Draw, checked: Checked, color: string): FrameNode {
  const path = MARKS[checked === 'false' ? 'true' : checked]
  const indicator = figma.createNodeFromSvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="${path}" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  )
  indicator.name = 'Indicator'
  indicator.fills = []
  for (const node of indicator.findAll((n) => n.type === 'VECTOR')) {
    const vector = node as VectorNode
    vector.strokes = [draw.paint(color)]
    vector.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }
  }
  return indicator
}

export const checkbox: ComponentDefinition = {
  name: 'Checkbox',
  description:
    'Checkbox. Code: `<Checkbox.Root size>` with `Checkbox.Control`, `Checkbox.Indicator` and `Checkbox.Label`.',
  async build(draw) {
    const set = await draw.variants(
      'Checkbox',
      CHECKBOX_AXES,
      async ({ checked, size, state }) => {
        const colors = checkboxColors(checked, state)
        const root = draw.component({ name: 'Checkbox' })
        draw.bind(root, 'itemSpacing', 'checkbox.gap')

        const control = draw.frame({ name: 'Control', justify: 'CENTER' })
        control.primaryAxisSizingMode = 'FIXED'
        control.counterAxisSizingMode = 'FIXED'
        draw.size(control, `checkbox.size.${size}`)
        draw.radius(control, 'checkbox.radius')
        draw.fill(control, colors.bg)
        draw.stroke(control, colors.border, 'control.border-width')
        if (state === 'focus') draw.focusRing(control)

        const indicator = mark(draw, checked, colors.mark)
        control.appendChild(indicator)
        draw.size(indicator, `checkbox.size.${size}`)
        indicator.visible = checked !== 'false'

        root.appendChild(control)
        root.appendChild(
          await draw.text('Label', {
            name: 'Label',
            style: LABEL_STYLES[size],
            color: state === 'disabled' ? 'color.fg.muted' : 'color.fg.default',
          }),
        )
        return root
      },
      {
        // A toggle has no hover rule: Figma would undo the click when the
        // pointer leaves the hovered variant.
        interactions: [
          {
            trigger: 'ON_CLICK',
            when: { checked: 'false', state: 'default' },
            set: { checked: 'true' },
          },
          {
            trigger: 'ON_CLICK',
            when: { checked: 'true', state: 'default' },
            set: { checked: 'false' },
          },
          {
            trigger: 'ON_CLICK',
            when: { checked: 'indeterminate', state: 'default' },
            set: { checked: 'true' },
          },
        ],
      },
    )

    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Label',
      layer: 'Label',
    })
    property(set, {
      name: 'Show label',
      type: 'BOOLEAN',
      value: true,
      layer: 'Label',
    })
    return set
  },
}
