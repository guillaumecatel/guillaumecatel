/**
 * Badge: `components/badge` of `@guillaumecatel/recipes`.
 */
import { property } from '../draw'
import { iconInstance } from './icon'
import { type ComponentDefinition, dependency } from './types'

export const BADGE_AXES = {
  variant: ['solid', 'subtle', 'outline'],
  tone: ['accent', 'neutral', 'danger', 'warning', 'success', 'info'],
  size: ['sm', 'md'],
} as const

type Variant = (typeof BADGE_AXES.variant)[number]

/** Background, text and border of a variant in a tone. */
export function badgeColors(
  variant: Variant,
  tone: string,
): { bg?: string; fg: string; border?: string } {
  switch (variant) {
    case 'solid':
      return { bg: `color.${tone}.solid`, fg: `color.${tone}.on-solid` }
    case 'subtle':
      return { bg: `color.${tone}.subtle`, fg: `color.${tone}.fg` }
    case 'outline':
      return { border: `color.${tone}.border`, fg: `color.${tone}.fg` }
  }
}

export const badge: ComponentDefinition = {
  name: 'Badge',
  description:
    'Badge. Code: `<Badge variant tone size>` from @guillaumecatel/svelte.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')

    const set = await draw.variants(
      'Badge',
      BADGE_AXES,
      async ({ variant, tone, size }) => {
        const colors = badgeColors(variant, tone)
        const root = draw.component({ name: 'Badge' })
        root.counterAxisSizingMode = 'FIXED'
        draw.bind(root, 'height', `badge.height.${size}`)
        draw.padding(root, { x: `badge.padding-x.${size}` })
        draw.bind(root, 'itemSpacing', 'badge.gap')
        draw.radius(root, 'badge.radius')
        draw.fill(root, colors.bg)
        draw.stroke(root, colors.border, 'border-width.sm')

        const leading = iconInstance(draw, icon, {
          name: 'Icon',
          size: 'size.icon.xs',
          color: colors.fg,
        })
        leading.visible = false
        root.appendChild(leading)
        root.appendChild(
          await draw.text('Badge', {
            name: 'Label',
            style: `typography.label.${size}`,
            color: colors.fg,
          }),
        )
        return root
      },
    )

    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Badge',
      layer: 'Label',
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
