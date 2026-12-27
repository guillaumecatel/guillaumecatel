import Color from 'colorjs.io'

import { resolver } from '@guillaumecatel/design-tokens'
import { modifiers } from '@guillaumecatel/design-tokens/modifiers'

/** The colors of the interface, by role, and the tokens they come from. */
const ROLES = {
  canvas: 'color.bg.canvas',
  frame: 'color.bg.frame',
  surface: 'color.surface.raised',
  line: 'color.border.default',
  text: 'color.fg.default',
  heading: 'color.fg.heading',
  muted: 'color.fg.muted',
  subtle: 'color.fg.subtle',
  selected: 'color.action.subtle',
  action: 'color.action.solid',
  onAction: 'color.action.on-solid',
  accent: 'color.accent.solid',
  onAccent: 'color.accent.on-solid',
  accentText: 'color.accent.fg',
  accentSubtle: 'color.accent.subtle',
  red: 'color.danger.solid',
  danger: 'color.danger.fg',
  success: 'color.success.fg',
} as const

export type Role = keyof typeof ROLES
export type Mode = 'light' | 'dark'
export type Rgb = [red: number, green: number, blue: number]
export type Palette = Record<Role, Rgb>

/**
 * The palettes of every theme of the design system. Imported as a macro: the
 * colors are computed when the CLI is built, and it ships without the tokens.
 */
export function palettes() {
  const themes = modifiers.find(({ name }) => name === 'theme')?.contexts ?? []
  const paletteOf = (theme: string, scheme: Mode) => {
    const tokens = resolver.apply({
      theme,
      scheme,
      density: 'comfortable',
      motion: 'no-preference',
    } as Parameters<typeof resolver.apply>[0])
    return Object.fromEntries(
      Object.entries(ROLES).map(([role, id]) => {
        const { $value } = tokens[id] as {
          $value: { colorSpace: string; components: (number | 'none')[] }
        }
        const color = new Color(
          $value.colorSpace,
          $value.components.map((part) => (part === 'none' ? 0 : part)) as Rgb,
        )
        const { coords } = color.to('srgb').toGamut()
        return [role, coords.map((part) => Math.round((part ?? 0) * 255))]
      }),
    ) as Palette
  }
  return Object.fromEntries(
    [...themes].map((theme) => [
      theme,
      { light: paletteOf(theme, 'light'), dark: paletteOf(theme, 'dark') },
    ]),
  )
}
