import type { OptimizedBuffer } from '@opentui/core'
import { RGBA } from '@opentui/core'

import type { Rgb } from './palettes'

/**
 * A drawing in square pixels: a terminal cell is twice as high as wide, so it
 * shows two of them, the upper half block over its background.
 */
export class Pixels {
  readonly data: Float32Array

  constructor(
    readonly width: number,
    readonly height: number,
  ) {
    this.data = new Float32Array(width * height * 3)
  }

  set(x: number, y: number, [r, g, b]: Rgb, alpha = 1) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return
    const { data } = this
    const i = (y * this.width + x) * 3
    data[i] = mix(data[i] ?? 0, r, alpha)
    data[i + 1] = mix(data[i + 1] ?? 0, g, alpha)
    data[i + 2] = mix(data[i + 2] ?? 0, b, alpha)
  }

  fill(color: Rgb) {
    this.rect(0, 0, this.width, this.height, color)
  }

  rect(x: number, y: number, width: number, height: number, color: Rgb) {
    for (let j = y; j < y + height; j++) {
      for (let i = x; i < x + width; i++) this.set(i, j, color)
    }
  }

  /**
   * Draws what `inside` holds within a box, with smooth edges: `inside` takes
   * the position of a point, and is asked nine times per pixel.
   */
  shape(
    [left, top, right, bottom]: [number, number, number, number],
    color: Rgb,
    inside: (x: number, y: number) => boolean,
    alpha = 1,
  ) {
    for (let y = Math.floor(top); y < Math.ceil(bottom); y++) {
      for (let x = Math.floor(left); x < Math.ceil(right); x++) {
        let hits = 0
        for (let n = 0; n < 9; n++) {
          const dx = ((n % 3) + 0.5) / 3
          const dy = (Math.floor(n / 3) + 0.5) / 3
          if (inside(x + dx, y + dy)) hits++
        }
        if (hits) this.set(x, y, color, (hits / 9) * alpha)
      }
    }
  }

  copy(source: Pixels) {
    this.data.set(source.data)
  }

  /** Covers this drawing with another one, as far as `amount` says. */
  cover(source: Pixels, amount: (x: number, y: number) => number) {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const alpha = Math.min(1, Math.max(0, amount(x, y)))
        if (!alpha) continue
        const i = (y * this.width + x) * 3
        for (let c = i; c < i + 3; c++) {
          this.data[c] = mix(this.data[c] ?? 0, source.data[c] ?? 0, alpha)
        }
      }
    }
  }

  paint(buffer: OptimizedBuffer) {
    const { data, width } = this
    for (let y = 0; y < this.height; y += 2) {
      for (let x = 0; x < width; x++) {
        load(upper, data, (y * width + x) * 3)
        load(lower, data, ((y + 1) * width + x) * 3)
        buffer.setCell(x, y / 2, '▀', upper, lower)
      }
    }
  }
}

// The buffer copies the colors it is given.
const upper = RGBA.fromInts(0, 0, 0)
const lower = RGBA.fromInts(0, 0, 0)
function load(color: RGBA, data: Float32Array, i: number) {
  color.r = (data[i] ?? 0) / 255
  color.g = (data[i + 1] ?? 0) / 255
  color.b = (data[i + 2] ?? 0) / 255
}

export const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount

export const mixRgb = (from: Rgb, to: Rgb, amount: number): Rgb => [
  mix(from[0], to[0], amount),
  mix(from[1], to[1], amount),
  mix(from[2], to[2], amount),
]

export const clamp = (value: number) => Math.min(1, Math.max(0, value))
export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
export const easeOut = (t: number) => 1 - (1 - t) ** 3
