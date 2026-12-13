/**
 * Button: `button` recipe of `@guillaumecatel/svelte` (`recipes/index.ts`).
 */
import { property } from '../draw'
import { iconInstance } from './icon'
import { type ComponentDefinition, dependency } from './types'

export const BUTTON_AXES = {
  variant: ['solid', 'outline', 'subtle', 'ghost'],
  tone: ['action', 'neutral', 'danger'],
  size: ['sm', 'md', 'lg'],
  state: ['default', 'hover', 'active', 'focus', 'disabled'],
} as const

type Variant = (typeof BUTTON_AXES.variant)[number]
type Tone = (typeof BUTTON_AXES.tone)[number]

export interface ButtonColors {
  /** Background, none for a transparent button. */
  bg?: string
  fg: string
  /** Border color: only `outline` draws its border. */
  border?: string
  hover?: string
  active?: string
}

/** Colors of each variant and tone, as in the compound variants. */
export const BUTTON_COLORS: Record<Variant, Record<Tone, ButtonColors>> = {
  solid: {
    action: {
      bg: 'color.action.solid',
      fg: 'color.action.on-solid',
      hover: 'color.action.solid-hover',
      active: 'color.action.solid-active',
    },
    neutral: {
      bg: 'color.neutral.solid',
      fg: 'color.neutral.on-solid',
      hover: 'color.neutral.solid-hover',
      active: 'color.neutral.solid-active',
    },
    danger: {
      bg: 'color.danger.solid',
      fg: 'color.danger.on-solid',
      hover: 'color.danger.solid-hover',
      active: 'color.danger.solid-active',
    },
  },
  outline: {
    action: {
      border: 'color.action.border',
      fg: 'color.action.fg',
      hover: 'color.action.subtle',
      active: 'color.action.subtle-hover',
    },
    neutral: {
      border: 'color.control.border',
      bg: 'color.control.bg',
      fg: 'color.fg.default',
      hover: 'color.control.bg-hover',
      active: 'color.neutral.subtle-hover',
    },
    danger: {
      border: 'color.danger.border',
      fg: 'color.danger.fg',
      hover: 'color.danger.subtle',
      active: 'color.danger.subtle-hover',
    },
  },
  subtle: {
    action: {
      bg: 'color.action.subtle',
      fg: 'color.action.fg',
      hover: 'color.action.subtle-hover',
    },
    neutral: {
      bg: 'color.neutral.subtle',
      fg: 'color.fg.default',
      hover: 'color.neutral.subtle-hover',
    },
    danger: {
      bg: 'color.danger.subtle',
      fg: 'color.danger.fg',
      hover: 'color.danger.subtle-hover',
    },
  },
  ghost: {
    action: {
      fg: 'color.action.fg',
      hover: 'color.action.subtle',
      active: 'color.action.subtle-hover',
    },
    neutral: {
      fg: 'color.fg.default',
      hover: 'color.neutral.subtle',
      active: 'color.neutral.subtle-hover',
    },
    danger: {
      fg: 'color.danger.fg',
      hover: 'color.danger.subtle',
      active: 'color.danger.subtle-hover',
    },
  },
}

/** Background of a state: `:active` keeps the hover color when it has none. */
export function buttonBackground(
  colors: ButtonColors,
  state: (typeof BUTTON_AXES.state)[number],
): string | undefined {
  if (state === 'hover') return colors.hover ?? colors.bg
  if (state === 'active') return colors.active ?? colors.hover ?? colors.bg
  return colors.bg
}

export const button: ComponentDefinition = {
  name: 'Button',
  description:
    'Button. Code: `<Button variant tone size>` from @guillaumecatel/svelte.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')

    const set = await draw.variants(
      'Button',
      BUTTON_AXES,
      async ({ variant, tone, size, state }) => {
        const colors = BUTTON_COLORS[variant][tone]
        const root = draw.component({ name: 'Button', justify: 'CENTER' })
        root.counterAxisSizingMode = 'FIXED'
        draw.bind(root, 'height', `button.height.${size}`)
        draw.padding(root, { x: `button.padding-x.${size}` })
        draw.bind(root, 'itemSpacing', `button.gap.${size}`)
        draw.radius(root, 'button.radius')
        draw.fill(root, buttonBackground(colors, state))
        draw.stroke(root, colors.border, 'button.border-width')
        if (state === 'focus') draw.focusRing(root)
        if (state === 'disabled') draw.disabled(root)

        const iconSize = `button.icon-size.${size}`
        const leading = iconInstance(draw, icon, {
          name: 'Leading icon',
          size: iconSize,
          color: colors.fg,
        })
        const trailing = iconInstance(draw, icon, {
          name: 'Trailing icon',
          size: iconSize,
          color: colors.fg,
        })
        leading.visible = false
        trailing.visible = false
        root.appendChild(leading)
        root.appendChild(
          await draw.text('Button', {
            name: 'Label',
            style: `typography.action.${size}`,
            color: colors.fg,
          }),
        )
        root.appendChild(trailing)
        return root
      },
      {
        interactions: [
          {
            trigger: 'ON_HOVER',
            when: { state: 'default' },
            set: { state: 'hover' },
          },
          {
            trigger: 'ON_PRESS',
            when: { state: 'hover' },
            set: { state: 'active' },
          },
        ],
      },
    )

    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Button',
      layer: 'Label',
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
