/**
 * Input: `input` recipe of `@guillaumecatel/svelte` (`recipes/index.ts`).
 */
import { property } from '../draw'
import { iconInstance } from './icon'
import {
  BODY_STYLES,
  FIELD_STATES,
  fieldBox,
  fieldColors,
  grow,
  SIZES,
} from './parts'
import { type ComponentDefinition, dependency } from './types'

export const INPUT_AXES = {
  size: SIZES,
  content: ['placeholder', 'value'],
  state: FIELD_STATES,
} as const

export const input: ComponentDefinition = {
  name: 'Input',
  description:
    'Text field. Code: `<Input size>` from @guillaumecatel/svelte, inside a `Field` for its label and messages.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')

    const set = await draw.variants(
      'Input',
      INPUT_AXES,
      async ({ size, content, state }) => {
        const colors = fieldColors(state, content === 'placeholder')
        const root = draw.component({ name: 'Input' })
        fieldBox(draw, root, { size, state })

        const iconColor =
          state === 'disabled' ? 'color.fg.disabled' : 'color.fg.muted'
        const slot = (name: string) => {
          const instance = iconInstance(draw, icon, {
            name,
            size: 'size.icon.sm',
            color: iconColor,
          })
          instance.visible = false
          return instance
        }
        root.appendChild(slot('Leading icon'))
        root.appendChild(
          grow(
            await draw.text(
              content === 'placeholder' ? 'Placeholder' : 'Value',
              {
                name: content === 'placeholder' ? 'Placeholder' : 'Value',
                style: BODY_STYLES[size],
                color: colors.fg,
              },
            ),
          ),
        )
        root.appendChild(slot('Trailing icon'))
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

    // One text property per content: a value keeps its own text.
    property(set, {
      name: 'Placeholder',
      type: 'TEXT',
      value: 'Placeholder',
      layer: 'Placeholder',
    })
    property(set, {
      name: 'Value',
      type: 'TEXT',
      value: 'Value',
      layer: 'Value',
    })
    for (const slot of ['Leading icon', 'Trailing icon']) {
      property(set, { name: slot, type: 'BOOLEAN', value: false, layer: slot })
      property(set, {
        name: `${slot} ↳`,
        type: 'INSTANCE_SWAP',
        value: icon.id,
        layer: slot,
      })
    }
    return set
  },
}
