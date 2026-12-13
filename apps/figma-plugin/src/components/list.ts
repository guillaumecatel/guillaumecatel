/**
 * Options and floating lists shared by Select, Combobox, Menu and Listbox:
 * `listItem`, `listContent` and `listItemGroupLabel` recipes.
 */
import { property } from '../draw'
import { iconInstance } from './icon'
import { grow, instanceOf, wrap } from './parts'
import { type ComponentDefinition, dependency } from './types'

export const LIST_ITEM_AXES = {
  /** `checked`: Select, Combobox, Menu; `selected`: Listbox. */
  state: ['default', 'highlighted', 'checked', 'selected', 'disabled'],
} as const

type State = (typeof LIST_ITEM_AXES.state)[number]

const LIST_WIDTH = 224

export function listItemColors(state: State): { bg?: string; fg: string } {
  switch (state) {
    case 'highlighted':
      return { bg: 'color.neutral.subtle', fg: 'color.fg.default' }
    case 'checked':
      return { fg: 'color.action.fg' }
    case 'selected':
      return { bg: 'color.action.subtle', fg: 'color.action.fg' }
    case 'disabled':
      return { fg: 'color.fg.disabled' }
    default:
      return { fg: 'color.fg.default' }
  }
}

export const listItem: ComponentDefinition = {
  name: 'List item',
  description:
    'Option of a list (`listItem` recipe): Select.Item, Combobox.Item, Menu.Item, Listbox.Item.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'List item',
      LIST_ITEM_AXES,
      async ({ state }) => {
        const colors = listItemColors(state)
        const root = draw.component({ name: 'List item' })
        root.primaryAxisSizingMode = 'FIXED'
        root.resize(LIST_WIDTH, root.height)
        draw.bind(root, 'minHeight', 'list-item.height')
        draw.padding(root, { x: 'list-item.padding-x' })
        draw.bind(root, 'itemSpacing', 'list-item.gap')
        draw.radius(root, 'list-item.radius')
        draw.fill(root, colors.bg)

        const leading = iconInstance(draw, icon, {
          name: 'Icon',
          size: 'size.icon.sm',
          color: colors.fg,
        })
        leading.visible = false
        root.appendChild(leading)
        root.appendChild(
          grow(
            await draw.text('Option', {
              name: 'Text',
              style: 'typography.body.sm',
              color: colors.fg,
            }),
          ),
        )
        const indicator = iconInstance(draw, icon, {
          name: 'Indicator',
          size: 'size.icon.sm',
          color: 'color.accent.fg',
        })
        indicator.visible = state === 'checked' || state === 'selected'
        root.appendChild(indicator)
        return root
      },
      {
        interactions: [
          {
            trigger: 'ON_HOVER',
            when: { state: 'default' },
            set: { state: 'highlighted' },
          },
        ],
      },
    )
    property(set, {
      name: 'Text',
      type: 'TEXT',
      value: 'Option',
      layer: 'Text',
    })
    property(set, {
      name: 'Icon',
      type: 'BOOLEAN',
      value: false,
      layer: 'Icon',
    })
    property(set, {
      name: 'Icon ↳',
      type: 'INSTANCE_SWAP',
      value: icon.id,
      layer: 'Icon',
    })
    return set
  },
}

export const list: ComponentDefinition = {
  name: 'List',
  description:
    'Floating list of options (`listContent` recipe): the content of Select, Combobox and Menu.',
  dependencies: ['List item'],
  async build(draw, built) {
    const item = dependency<ComponentSetNode>(built, 'List item')
    const root = draw.component({
      name: 'List',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    root.counterAxisSizingMode = 'FIXED'
    root.resize(LIST_WIDTH, root.height)
    draw.padding(root, {
      x: 'popover.list-padding',
      y: 'popover.list-padding',
    })
    draw.radius(root, 'popover.radius')
    draw.fill(root, 'color.surface.raised')
    draw.stroke(root, 'color.border.default', 'border-width.sm')
    await draw.shadow(root, 'popover.shadow')

    const groupLabel = await draw.text('Group', {
      name: 'Group label text',
      style: 'typography.label.sm',
      color: 'color.fg.muted',
    })
    const labelRow = draw.frame({ name: 'Group label' })
    draw.padding(labelRow, { x: 'list-item.padding-x', y: 'space.2xs' })
    labelRow.appendChild(groupLabel)
    root.appendChild(labelRow)
    labelRow.layoutSizingHorizontal = 'FILL'
    wrap(groupLabel)

    const items: [string, string][] = [
      ['default', 'Option 1'],
      ['highlighted', 'Option 2'],
      ['checked', 'Option 3'],
      ['disabled', 'Option 4'],
    ]
    for (const [state, text] of items) {
      const option = instanceOf(item, { state }, { Text: text })
      root.appendChild(option)
      option.layoutSizingHorizontal = 'FILL'
    }
    property(root, {
      name: 'Group label',
      type: 'BOOLEAN',
      value: true,
      layer: 'Group label',
    })
    return root
  },
}
