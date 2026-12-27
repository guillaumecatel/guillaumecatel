/**
 * Controls drawn in a field box (`input` recipe): Textarea, Select, Combobox,
 * Number input, Password input, Tags input, Pin input, and the Listbox.
 */
import type { Draw } from '../draw'
import { property } from '../draw'
import { iconInstance } from './icon'
import {
  BODY_STYLES,
  FIELD_STATES,
  FIELD_WIDTH,
  type FieldState,
  fieldBox,
  fieldColors,
  grow,
  instanceOf,
  SIZES,
  type Size,
  wrap,
} from './parts'
import { type ComponentDefinition, dependency } from './types'

const FIELD_AXES = { size: SIZES, state: FIELD_STATES } as const

const focusOnClick = {
  interactions: [
    {
      trigger: 'ON_CLICK' as const,
      when: { state: 'default' as const },
      set: { state: 'focus' as const },
    },
  ],
}

/** Icon of a field box, muted: a disabled box fades as a whole. */
function addon(draw: Draw, icon: ComponentNode, name: string): InstanceNode {
  return iconInstance(draw, icon, {
    name,
    size: 'size.icon.sm',
    color: 'color.fg.muted',
  })
}

function fieldText(
  draw: Draw,
  text: string,
  {
    name,
    size,
    state,
    placeholder = false,
  }: {
    name: string
    size: Size
    state: FieldState
    placeholder?: boolean
  },
) {
  return draw.text(text, {
    name,
    style: BODY_STYLES[size],
    color: fieldColors(state, placeholder).fg,
  })
}

export const textarea: ComponentDefinition = {
  name: 'Textarea',
  description:
    'Multi-line text field (`textarea` recipe). Code: `<Textarea size>`.',
  async build(draw) {
    const paddingY: Record<Size, string> = {
      sm: 'space.xs',
      md: 'space.sm',
      lg: 'space.md',
    }
    const set = await draw.variants(
      'Textarea',
      FIELD_AXES,
      async ({ size, state }) => {
        const colors = fieldColors(state, true)
        const root = draw.component({
          name: 'Textarea',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        root.counterAxisSizingMode = 'FIXED'
        root.resize(FIELD_WIDTH, root.height)
        draw.bind(root, 'minHeight', 'input.textarea-min-height')
        draw.padding(root, { x: `input.padding-x.${size}`, y: paddingY[size] })
        draw.radius(root, 'input.multiline-radius')
        draw.fill(root, colors.bg)
        draw.stroke(root, colors.border, colors.borderWidth)
        if (state === 'disabled') draw.disabled(root)
        const text = await fieldText(draw, 'Write a message…', {
          name: 'Text',
          size,
          state,
          placeholder: true,
        })
        root.appendChild(text)
        wrap(text)
        return root
      },
      focusOnClick,
    )
    property(set, {
      name: 'Text',
      type: 'TEXT',
      value: 'Write a message…',
      layer: 'Text',
    })
    return set
  },
}

/** Select trigger and Combobox control: a value and a trailing chevron. */
function chooser(
  name: 'Select' | 'Combobox',
  description: string,
  placeholder: string,
): ComponentDefinition {
  return {
    name,
    description,
    dependencies: ['Icon'],
    async build(draw, built) {
      const icon = dependency<ComponentNode>(built, 'Icon')
      const set = await draw.variants(
        name,
        FIELD_AXES,
        async ({ size, state }) => {
          const root = draw.component({ name })
          fieldBox(draw, root, { size, state })
          root.appendChild(
            grow(
              await fieldText(draw, placeholder, {
                name: 'Value',
                size,
                state,
                placeholder: true,
              }),
            ),
          )
          const clear = addon(draw, icon, 'Clear')
          clear.visible = false
          root.appendChild(clear)
          root.appendChild(addon(draw, icon, 'Chevron'))
          return root
        },
        focusOnClick,
      )
      property(set, {
        name: 'Value',
        type: 'TEXT',
        value: placeholder,
        layer: 'Value',
      })
      property(set, {
        name: 'Clear',
        type: 'BOOLEAN',
        value: false,
        layer: 'Clear',
      })
      property(set, {
        name: 'Chevron ↳',
        type: 'INSTANCE_SWAP',
        value: icon.id,
        layer: 'Chevron',
      })
      return set
    },
  }
}

export const select = chooser(
  'Select',
  'Select trigger. Code: `<Select.Root size>`; its content is the List component.',
  'Select an option',
)

export const combobox = chooser(
  'Combobox',
  'Combobox control: an input and its trigger. Code: `<Combobox.Root size>`; its content is the List component.',
  'Search…',
)

export const numberInput: ComponentDefinition = {
  name: 'Number input',
  description: 'Number field with steppers. Code: `<NumberInput.Root size>`.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'Number input',
      FIELD_AXES,
      async ({ size, state }) => {
        const root = draw.component({ name: 'Number input' })
        fieldBox(draw, root, { size, state })
        const value = grow(
          await fieldText(draw, '42', { name: 'Value', size, state }),
        )
        value.textAlignHorizontal = 'CENTER'
        root.appendChild(addon(draw, icon, 'Decrement'))
        root.appendChild(value)
        root.appendChild(addon(draw, icon, 'Increment'))
        return root
      },
      focusOnClick,
    )
    property(set, { name: 'Value', type: 'TEXT', value: '42', layer: 'Value' })
    return set
  },
}

export const passwordInput: ComponentDefinition = {
  name: 'Password input',
  description:
    'Password field with a visibility toggle. Code: `<PasswordInput.Root size>`.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'Password input',
      { ...FIELD_AXES, visible: ['false', 'true'] },
      async ({ size, state, visible }) => {
        const root = draw.component({ name: 'Password input' })
        fieldBox(draw, root, { size, state })
        root.appendChild(
          grow(
            await fieldText(
              draw,
              visible === 'true' ? 'correct-horse' : '•••••••••••••',
              { name: 'Value', size, state },
            ),
          ),
        )
        root.appendChild(addon(draw, icon, 'Visibility'))
        return root
      },
      {
        interactions: [
          {
            trigger: 'ON_CLICK',
            when: { state: 'default' },
            set: { state: 'focus' },
          },
        ],
      },
    )
    return set
  },
}

export const tagsInput: ComponentDefinition = {
  name: 'Tags input',
  description: 'Field of tags. Code: `<TagsInput.Root size>`.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'Tags input',
      FIELD_AXES,
      async ({ size, state }) => {
        const root = draw.component({ name: 'Tags input' })
        fieldBox(draw, root, { size, state, height: 'auto' })
        for (const [index, text] of ['Design', 'Tokens'].entries()) {
          const tag = draw.frame({ name: `Tag ${index + 1}` })
          tag.counterAxisSizingMode = 'FIXED'
          draw.bind(tag, 'height', `tags-input.tag-height.${size}`)
          draw.padding(tag, { x: 'tags-input.tag-padding-x' })
          draw.bind(tag, 'itemSpacing', 'space.3xs')
          draw.radius(tag, 'tags-input.tag-radius')
          draw.fill(tag, 'tags-input.tag-bg')
          tag.appendChild(
            await draw.text(text, {
              name: 'Text',
              style: 'typography.action.sm',
              color: 'color.fg.default',
            }),
          )
          tag.appendChild(
            iconInstance(draw, icon, {
              name: 'Delete',
              size: 'size.icon.xs',
              color: 'color.fg.muted',
            }),
          )
          root.appendChild(tag)
        }
        root.appendChild(
          await fieldText(draw, 'Add a tag…', {
            name: 'Placeholder',
            size,
            state,
            placeholder: true,
          }),
        )
        return root
      },
      focusOnClick,
    )
    return set
  },
}

export const pinInput: ComponentDefinition = {
  name: 'Pin input',
  description: 'One-time code field. Code: `<PinInput.Root size>`.',
  async build(draw) {
    const styles: Record<Size, string> = {
      sm: 'typography.body.sm',
      md: 'typography.body.md',
      lg: 'typography.heading.xs',
    }
    return draw.variants(
      'Pin input',
      {
        size: SIZES,
        state: ['default', 'focus', 'invalid', 'disabled'] as const,
      },
      async ({ size, state }) => {
        const root = draw.component({ name: 'Pin input' })
        draw.bind(root, 'itemSpacing', 'space.sm')
        for (const [index, digit] of ['4', '2', '', ''].entries()) {
          // The focus ring is on the first empty cell.
          const cellState: FieldState =
            state === 'focus' ? (index === 2 ? 'focus' : 'default') : state
          const colors = fieldColors(cellState)
          const cell = draw.frame({
            name: `Cell ${index + 1}`,
            justify: 'CENTER',
          })
          cell.primaryAxisSizingMode = 'FIXED'
          cell.counterAxisSizingMode = 'FIXED'
          draw.size(cell, `input.height.${size}`)
          draw.radius(cell, 'input.radius')
          draw.fill(cell, colors.bg)
          draw.stroke(cell, colors.border, colors.borderWidth)
          cell.appendChild(
            await draw.text(digit || '●', {
              name: 'Digit',
              style: styles[size],
              color: digit ? colors.fg : 'color.control.placeholder',
            }),
          )
          root.appendChild(cell)
        }
        if (state === 'disabled') draw.disabled(root)
        return root
      },
    )
  },
}

export const listbox: ComponentDefinition = {
  name: 'Listbox',
  description:
    'Inline list of options. Code: `<Listbox.Root>`; options are List item (`selected` state).',
  dependencies: ['List item'],
  async build(draw, built) {
    const item = dependency<ComponentSetNode>(built, 'List item')
    const root = draw.component({
      name: 'Listbox',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    root.counterAxisSizingMode = 'FIXED'
    root.resize(FIELD_WIDTH, root.height)
    draw.padding(root, {
      x: 'popover.list-padding',
      y: 'popover.list-padding',
    })
    draw.bind(root, 'itemSpacing', 'space.3xs')
    draw.radius(root, 'input.multiline-radius')
    draw.fill(root, 'color.control.bg')
    draw.stroke(root, 'color.control.border', 'border-width.sm')
    for (const [state, text] of [
      ['default', 'Option 1'],
      ['selected', 'Option 2'],
      ['default', 'Option 3'],
      ['disabled', 'Option 4'],
    ]) {
      const option = instanceOf(
        item,
        { state: state ?? 'default' },
        { Text: text ?? '' },
      )
      root.appendChild(option)
      option.layoutSizingHorizontal = 'FILL'
    }
    return root
  },
}
