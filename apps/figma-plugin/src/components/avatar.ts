/**
 * Avatar: `components/avatar` of `@guillaumecatel/recipes`, with its fallback
 * (initials). An image goes in the fill of the root.
 */
import { property } from '../draw'
import type { ComponentDefinition } from './types'

export const AVATAR_AXES = {
  size: ['xs', 'sm', 'md', 'lg', 'xl'],
} as const

/** Text style of the fallback of each size. */
export const AVATAR_TEXT = {
  xs: 'typography.caption',
  sm: 'typography.action.sm',
  md: 'typography.action.md',
  lg: 'typography.action.lg',
  xl: 'typography.heading.sm',
} as const

export const avatar: ComponentDefinition = {
  name: 'Avatar',
  description:
    'Avatar with its initials fallback. Code: `<Avatar.Root size>` from @guillaumecatel/svelte. For a photo, add an image fill to the root.',
  async build(draw) {
    const set = await draw.variants('Avatar', AVATAR_AXES, async ({ size }) => {
      const root = draw.component({ name: 'Avatar', justify: 'CENTER' })
      root.primaryAxisSizingMode = 'FIXED'
      root.counterAxisSizingMode = 'FIXED'
      root.clipsContent = true
      draw.size(root, `avatar.size.${size}`)
      draw.radius(root, 'avatar.radius')
      draw.fill(root, 'avatar.bg')
      const initials = await draw.text('AB', {
        name: 'Initials',
        style: AVATAR_TEXT[size],
        color: 'avatar.fg',
      })
      initials.textCase = 'UPPER'
      root.appendChild(initials)
      return root
    })

    property(set, {
      name: 'Initials',
      type: 'TEXT',
      value: 'AB',
      layer: 'Initials',
    })
    return set
  },
}
