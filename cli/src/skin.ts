import { type Mode, type Palette, palettes, type Role } from './palettes' with {
  type: 'macro',
}
import { clamp, easeInOut, mixRgb } from './pixels'

const ALL = palettes() as unknown as Record<string, Record<Mode, Palette>>
export const THEMES = Object.keys(ALL)

const FADE = 0.45

/** The blue of the paintings, in both modes. */
export const BLUE = paletteOf('mondrian', 'light').action

/** The theme and the mode on screen, and the passage from one to the next. */
export class Skin {
  /** Colors of the moment, between two palettes during a change. */
  colors: Palette
  private from: Palette
  private progress = 1

  constructor(
    public theme: string,
    public mode: Mode,
  ) {
    this.colors = this.from = this.target
  }

  get target() {
    return paletteOf(this.theme, this.mode)
  }

  get changing() {
    return this.progress < 1
  }

  change(theme: string, mode: Mode, animate: boolean) {
    if (!ALL[theme]) return
    this.from = this.colors
    this.theme = theme
    this.mode = mode
    this.progress = animate ? 0 : 1
    if (!animate) this.colors = this.target
  }

  step(delta: number) {
    if (!this.changing) return
    this.progress = clamp(this.progress + delta / FADE)
    const amount = easeInOut(this.progress)
    const { from, target } = this
    this.colors = Object.fromEntries(
      (Object.keys(target) as Role[]).map((role) => [
        role,
        mixRgb(from[role], target[role], amount),
      ]),
    ) as Palette
  }
}

export function paletteOf(theme: string, mode: Mode) {
  const palette = ALL[theme]?.[mode]
  if (!palette) throw new Error(`No theme "${theme}"`)
  return palette
}
