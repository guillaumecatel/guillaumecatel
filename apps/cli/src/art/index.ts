import type { Palette } from '../palettes'
import type { Pixels } from '../pixels'
import { bauhaus } from './bauhaus'
import { cherryBlossom } from './cherry-blossom'
import { mondrian } from './mondrian'

/** A living picture, in the spirit of a theme. Times are in seconds. */
export interface Art {
  /** Moves the picture on. */
  step(delta: number): void
  draw(pixels: Pixels, palette: Palette): void
  /** The pointer is over this pixel. */
  touch(x: number, y: number): void
}
export interface Stage {
  width: number
  height: number
  /** A still picture: shown complete at once. */
  still: boolean
  random(): number
}
export type CreateArt = (stage: Stage) => Art

export const ART: Record<string, CreateArt> = {
  bauhaus,
  'cherry-blossom': cherryBlossom,
  mondrian,
}
