/**
 * Switch: `components/switch` of `@guillaumecatel/recipes`. The track is twice
 * the thumb plus its padding, as in the code: a spacer of the thumb size
 * stands where the thumb goes when it is checked.
 */
import { property } from '../draw'
import type { ComponentDefinition } from './types'

export const SWITCH_AXES = {
  checked: ['false', 'true'],
  size: ['sm', 'md', 'lg'],
  state: ['default', 'focus', 'disabled'],
} as const

const LABEL_STYLES = {
  sm: 'typography.action.sm',
  md: 'typography.action.md',
  lg: 'typography.action.lg',
} as const

export const switchComponent: ComponentDefinition = {
  name: 'Switch',
  description:
    'Switch. Code: `<Switch.Root size>` with `Switch.Control`, `Switch.Thumb` and `Switch.Label`.',
  async build(draw) {
    const set = await draw.variants(
      'Switch',
      SWITCH_AXES,
      async ({ checked, size, state }) => {
        const on = checked === 'true'
        const thumbSize = `switch.thumb-size.${size}`
        const root = draw.component({ name: 'Switch' })
        draw.bind(root, 'itemSpacing', 'switch.gap')

        const track = draw.frame({ name: 'Control' })
        draw.padding(track, {
          x: 'switch.track-padding',
          y: 'switch.track-padding',
        })
        draw.radius(track, 'radius.full')
        draw.fill(track, on ? 'switch.track-bg-checked' : 'switch.track-bg')
        if (on) {
          draw.stroke(
            track,
            'switch.track-border-checked',
            'control.border-width',
          )
        }
        if (state === 'focus') draw.focusRing(track)
        if (state === 'disabled') draw.disabled(track)

        const thumb = draw.frame({ name: 'Thumb' })
        thumb.primaryAxisSizingMode = 'FIXED'
        thumb.counterAxisSizingMode = 'FIXED'
        draw.size(thumb, thumbSize)
        draw.radius(thumb, 'radius.full')
        draw.fill(thumb, on ? 'switch.thumb-checked' : 'switch.thumb')
        await draw.shadow(thumb, 'shadow.xs')

        const spacer = draw.frame({ name: 'Spacer' })
        spacer.primaryAxisSizingMode = 'FIXED'
        spacer.counterAxisSizingMode = 'FIXED'
        draw.size(spacer, thumbSize)

        for (const part of on ? [spacer, thumb] : [thumb, spacer]) {
          track.appendChild(part)
        }
        root.appendChild(track)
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
