/**
 * Choice controls: Radio, Radio group, Toggle, Toggle group, Segment group,
 * Slider and Rating group.
 */
import type { Draw } from '../draw'
import { property } from '../draw'
import { iconInstance } from './icon'
import {
  ACTION_STYLES,
  FIELD_WIDTH,
  fieldLabel,
  instanceOf,
  SIZES,
} from './parts'
import { type ComponentDefinition, dependency } from './types'

const toggleOnClick = (axis: 'checked' | 'pressed') => ({
  interactions: [
    {
      trigger: 'ON_CLICK' as const,
      when: { [axis]: 'false', state: 'default' },
      set: { [axis]: 'true' },
    },
    {
      trigger: 'ON_CLICK' as const,
      when: { [axis]: 'true', state: 'default' },
      set: { [axis]: 'false' },
    },
  ],
})

/** Text of an option of each size: regular, under the label of its group. */
const OPTION_STYLES: Record<(typeof SIZES)[number], string> = {
  sm: 'typography.caption',
  md: 'typography.body.sm',
  lg: 'typography.body.md',
}

/** Text of an option (`RadioGroup.ItemText`). */
function choiceLabel(
  draw: Draw,
  size: (typeof SIZES)[number],
  disabled: boolean,
) {
  return draw.text('Label', {
    name: 'Label',
    style: OPTION_STYLES[size],
    color: disabled ? 'color.fg.muted' : 'color.fg.default',
  })
}

export const radio: ComponentDefinition = {
  name: 'Radio',
  description:
    'Option of a radio group (`RadioGroup.Item`). Code: `<RadioGroup.Root size>`.',
  async build(draw) {
    const set = await draw.variants(
      'Radio',
      {
        checked: ['false', 'true'],
        size: SIZES,
        state: ['default', 'hover', 'focus', 'invalid', 'disabled'],
      },
      async ({ checked, size, state }) => {
        const on = checked === 'true'
        const disabled = state === 'disabled'
        const root = draw.component({ name: 'Radio' })
        draw.bind(root, 'itemSpacing', 'radio.gap')

        // As the Checkbox control: a centered auto-layout box.
        const control = draw.frame({ name: 'Control', justify: 'CENTER' })
        control.primaryAxisSizingMode = 'FIXED'
        control.counterAxisSizingMode = 'FIXED'
        draw.size(control, `radio.size.${size}`)
        draw.radius(control, 'radius.full')
        draw.fill(
          control,
          disabled
            ? 'color.control.bg-disabled'
            : on
              ? 'radio.bg-checked'
              : 'color.control.bg',
        )
        const border = disabled
          ? 'color.control.border'
          : on
            ? 'radio.border-checked'
            : state === 'invalid'
              ? 'color.danger.solid'
              : state === 'hover'
                ? 'color.control.border-hover'
                : 'color.control.border'
        draw.stroke(control, border, 'control.border-width')
        if (state === 'focus') draw.focusRing(control)

        // The dot is 40% of the control, as `before:size-[40%]`. Only shown
        // when checked: an empty control has no child.
        if (on) {
          const dot = figma.createEllipse()
          dot.name = 'Dot'
          const side = Math.max(1, Math.round(control.width * 0.4))
          dot.resize(side, side)
          draw.fill(dot, disabled ? 'color.fg.disabled' : 'radio.dot-checked')
          control.appendChild(dot)
        }

        root.appendChild(control)
        root.appendChild(await choiceLabel(draw, size, disabled))
        return root
      },
      {
        interactions: [
          {
            trigger: 'ON_CLICK',
            when: { checked: 'false', state: 'default' },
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
    return set
  },
}

export const radioGroup: ComponentDefinition = {
  name: 'Radio group',
  description: 'Radio group. Code: `<RadioGroup.Root orientation size>`.',
  dependencies: ['Radio'],
  async build(draw, built) {
    const radios = dependency<ComponentSetNode>(built, 'Radio')
    const set = await draw.variants(
      'Radio group',
      { orientation: ['vertical', 'horizontal'], size: SIZES },
      async ({ orientation, size }) => {
        const root = draw.component({
          name: 'Radio group',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        draw.bind(root, 'itemSpacing', 'space.2xs')
        root.appendChild(await fieldLabel(draw, 'Plan'))
        const items = draw.frame({
          name: 'Items',
          direction: orientation === 'vertical' ? 'VERTICAL' : 'HORIZONTAL',
          align: orientation === 'vertical' ? 'MIN' : 'CENTER',
        })
        draw.bind(
          items,
          'itemSpacing',
          orientation === 'vertical' ? 'space.sm' : 'space.lg',
        )
        for (const [index, text] of ['Free', 'Pro', 'Team'].entries()) {
          items.appendChild(
            instanceOf(
              radios,
              { checked: index === 0 ? 'true' : 'false', size },
              { Label: text },
            ),
          )
        }
        root.appendChild(items)
        return root
      },
    )
    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Plan',
      layer: 'Label',
    })
    return set
  },
}

export const toggle: ComponentDefinition = {
  name: 'Toggle',
  description:
    'Two-state button (`toggleItem` recipe). Code: `<Toggle.Root size>`.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'Toggle',
      {
        pressed: ['false', 'true'],
        size: SIZES,
        state: ['default', 'hover', 'focus', 'disabled'],
      },
      async ({ pressed, size, state }) => {
        const on = pressed === 'true'
        const hover = state === 'hover'
        const fg = on
          ? 'toggle.fg-pressed'
          : hover
            ? 'color.fg.default'
            : 'color.fg.muted'
        const root = draw.component({ name: 'Toggle', justify: 'CENTER' })
        root.counterAxisSizingMode = 'FIXED'
        draw.bind(root, 'height', `toggle.height.${size}`)
        draw.bind(root, 'minWidth', `toggle.height.${size}`)
        draw.padding(root, { x: `toggle.padding-x.${size}` })
        draw.bind(root, 'itemSpacing', 'space.2xs')
        draw.radius(root, 'toggle.radius')
        draw.fill(
          root,
          on ? 'toggle.bg-pressed' : hover ? 'color.neutral.subtle' : undefined,
        )
        if (state === 'focus') draw.focusRing(root)
        if (state === 'disabled') draw.disabled(root)
        root.appendChild(
          iconInstance(draw, icon, {
            name: 'Icon',
            size: size === 'lg' ? 'size.icon.md' : 'size.icon.sm',
            color: fg,
          }),
        )
        root.appendChild(
          await draw.text('Bold', {
            name: 'Label',
            style: ACTION_STYLES[size],
            color: fg,
          }),
        )
        return root
      },
      toggleOnClick('pressed'),
    )
    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Bold',
      layer: 'Label',
    })
    property(set, {
      name: 'Show label',
      type: 'BOOLEAN',
      value: true,
      layer: 'Label',
    })
    property(set, { name: 'Icon', type: 'BOOLEAN', value: true, layer: 'Icon' })
    property(set, {
      name: 'Icon ↳',
      type: 'INSTANCE_SWAP',
      value: icon.id,
      layer: 'Icon',
    })
    return set
  },
}

export const toggleGroup: ComponentDefinition = {
  name: 'Toggle group',
  description: 'Group of toggles. Code: `<ToggleGroup.Root size>`.',
  dependencies: ['Toggle'],
  async build(draw, built) {
    const toggles = dependency<ComponentSetNode>(built, 'Toggle')
    return draw.variants('Toggle group', { size: SIZES }, async ({ size }) => {
      const root = draw.component({ name: 'Toggle group' })
      draw.bind(root, 'itemSpacing', 'space.3xs')
      draw.radius(root, 'toggle.radius')
      for (const [index, text] of ['Bold', 'Italic', 'Underline'].entries()) {
        root.appendChild(
          instanceOf(
            toggles,
            { pressed: index === 0 ? 'true' : 'false', size },
            { Label: text },
          ),
        )
      }
      return root
    })
  },
}

export const segmentItem: ComponentDefinition = {
  name: 'Segment group item',
  description: 'Option of a segment group (`SegmentGroup.Item`).',
  async build(draw) {
    const set = await draw.variants(
      'Segment group item',
      {
        checked: ['false', 'true'],
        size: SIZES,
        state: ['default', 'hover', 'focus', 'disabled'],
      },
      async ({ checked, size, state }) => {
        const on = checked === 'true'
        const root = draw.component({
          name: 'Segment group item',
          justify: 'CENTER',
        })
        root.counterAxisSizingMode = 'FIXED'
        // The item is the group height minus its padding: the group sizes it.
        draw.bind(root, 'height', `segment-group.height.${size}`)
        draw.padding(root, { x: `segment-group.padding-x.${size}` })
        draw.radius(root, 'segment-group.radius')
        if (on) {
          draw.fill(root, 'segment-group.indicator')
          await draw.shadow(root, 'shadow.xs')
        }
        if (state === 'focus') draw.focusRing(root)
        root.appendChild(
          await draw.text('Option', {
            name: 'Label',
            style: ACTION_STYLES[size],
            color:
              state === 'disabled'
                ? 'color.fg.disabled'
                : on || state === 'hover'
                  ? 'color.fg.default'
                  : 'color.fg.muted',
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
        ],
      },
    )
    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Option',
      layer: 'Label',
    })
    return set
  },
}

export const segmentGroup: ComponentDefinition = {
  name: 'Segment group',
  description: 'Segmented control. Code: `<SegmentGroup.Root size>`.',
  dependencies: ['Segment group item'],
  async build(draw, built) {
    const items = dependency<ComponentSetNode>(built, 'Segment group item')
    return draw.variants('Segment group', { size: SIZES }, async ({ size }) => {
      const root = draw.component({ name: 'Segment group' })
      root.counterAxisSizingMode = 'FIXED'
      draw.bind(root, 'height', `segment-group.height.${size}`)
      draw.padding(root, {
        x: 'segment-group.padding',
        y: 'segment-group.padding',
      })
      draw.radius(root, 'segment-group.radius')
      draw.fill(root, 'segment-group.bg')
      for (const [index, text] of ['Day', 'Week', 'Month'].entries()) {
        const item = instanceOf(
          items,
          { checked: index === 0 ? 'true' : 'false', size },
          { Label: text },
        )
        root.appendChild(item)
        item.layoutSizingVertical = 'FILL'
      }
      return root
    })
  },
}

export const slider: ComponentDefinition = {
  name: 'Slider',
  description: 'Slider. Code: `<Slider.Root size>`.',
  async build(draw) {
    const set = await draw.variants(
      'Slider',
      { size: SIZES, state: ['default', 'focus', 'disabled'] },
      async ({ size, state }) => {
        const disabled = state === 'disabled'
        const root = draw.component({
          name: 'Slider',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        root.counterAxisSizingMode = 'FIXED'
        root.resize(FIELD_WIDTH, root.height)
        draw.bind(root, 'itemSpacing', 'space.2xs')

        const header = draw.frame({ name: 'Header', justify: 'SPACE_BETWEEN' })
        header.appendChild(await fieldLabel(draw, 'Volume', disabled))
        header.appendChild(
          await draw.text('40', {
            name: 'Value',
            style: 'typography.caption',
            color: 'color.fg.muted',
          }),
        )
        root.appendChild(header)
        header.layoutSizingHorizontal = 'FILL'

        const control = draw.frame({ name: 'Control' })
        draw.bind(control, 'minHeight', `slider.thumb-size.${size}`)
        const bar = (name: string, color: string, side: 'start' | 'end') => {
          const node = draw.frame({ name })
          node.counterAxisSizingMode = 'FIXED'
          draw.bind(node, 'height', `slider.track-size.${size}`)
          draw.fill(node, color)
          const corners =
            side === 'start'
              ? (['topLeftRadius', 'bottomLeftRadius'] as const)
              : (['topRightRadius', 'bottomRightRadius'] as const)
          for (const corner of corners) draw.bind(node, corner, 'radius.full')
          return node
        }
        const range = bar(
          'Range',
          disabled ? 'color.fg.disabled' : 'slider.range',
          'start',
        )
        const thumb = draw.frame({ name: 'Thumb' })
        thumb.primaryAxisSizingMode = 'FIXED'
        thumb.counterAxisSizingMode = 'FIXED'
        draw.size(thumb, `slider.thumb-size.${size}`)
        draw.radius(thumb, 'radius.full')
        draw.fill(thumb, 'slider.thumb')
        draw.stroke(
          thumb,
          disabled ? 'color.fg.disabled' : 'slider.thumb-border',
          'border-width.md',
        )
        await draw.shadow(thumb, 'shadow.sm')
        if (state === 'focus') draw.focusRing(thumb)
        const track = bar('Track', 'slider.track', 'end')
        for (const part of [range, thumb, track]) control.appendChild(part)
        root.appendChild(control)
        control.layoutSizingHorizontal = 'FILL'
        // A value of 40%: the range is 40% of the default width.
        range.layoutSizingHorizontal = 'FIXED'
        range.resize(FIELD_WIDTH * 0.4, range.height)
        track.layoutSizingHorizontal = 'FILL'
        return root
      },
    )
    property(set, {
      name: 'Header',
      type: 'BOOLEAN',
      value: true,
      layer: 'Header',
    })
    return set
  },
}

const STAR =
  'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'

export const ratingGroup: ComponentDefinition = {
  name: 'Rating group',
  description: 'Star rating. Code: `<RatingGroup.Root size>`.',
  async build(draw) {
    return draw.variants(
      'Rating group',
      { size: SIZES, value: ['0', '1', '2', '3', '4', '5'] },
      async ({ size, value }) => {
        const root = draw.component({ name: 'Rating group' })
        draw.bind(root, 'itemSpacing', 'rating-group.gap')
        for (let index = 1; index <= 5; index++) {
          const star = figma.createNodeFromSvg(
            `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="${STAR}" fill="#000"/></svg>`,
          )
          star.name = `Star ${index}`
          star.fills = []
          const color =
            index <= Number(value) ? 'rating-group.fill' : 'rating-group.empty'
          for (const node of star.findAll((n) => n.type === 'VECTOR')) {
            const vector = node as VectorNode
            draw.fill(vector, color)
            vector.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }
          }
          draw.size(star, `rating-group.size.${size}`)
          root.appendChild(star)
        }
        return root
      },
    )
  },
}
