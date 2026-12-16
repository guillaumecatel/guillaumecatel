import type { Palette, Rgb } from '../palettes'
import { clamp, easeOut, mixRgb } from '../pixels'
import type { CreateArt } from '.'

interface Branch {
  from: [number, number]
  to: [number, number]
  thickness: [number, number]
  /** Moment of the growth when it starts, from 0 to 1. */
  at: number
}
interface Flower {
  x: number
  y: number
  size: number
  angle: number
  at: number
  shade: number
}
interface Petal {
  x: number
  y: number
  speed: number
  size: number
  angle: number
  spin: number
  phase: number
  shade: number
  /** Push of the pointer. */
  push: number
}

/** Over how many seconds the tree grows, then opens its flowers. */
const GROWTH = 1.8

/** A branch in bloom before the moon, and the petals it loses. */
export const cherryBlossom: CreateArt = ({ width, height, still, random }) => {
  const between = (min: number, max: number) => min + random() * (max - min)
  const unit = Math.max(8, Math.min(width, height * 0.8)) / 48
  const branches: Branch[] = []
  const flowers: Flower[] = []

  const bloom = (x: number, y: number, at: number, spread: number) =>
    flowers.push({
      x: x + between(-spread, spread),
      y: y + between(-spread, spread),
      size: between(3.4, 6) * Math.max(0.75, unit),
      angle: between(0, Math.PI),
      at: at + random() * 0.3,
      shade: random(),
    })
  const grow = (
    x: number,
    y: number,
    angle: number,
    length: number,
    thickness: number,
    depth: number,
  ) => {
    const at = 1 - depth / 5
    let [px, py, direction] = [x, y, angle]
    const parts = 3
    for (let part = 0; part < parts; part++) {
      direction += between(-0.28, 0.28)
      const nx = px + (Math.cos(direction) * length) / parts
      const ny = py + (Math.sin(direction) * length) / parts
      const narrow = (n: number) => thickness * (1 - (n / parts) * 0.4)
      branches.push({
        from: [px, py],
        to: [nx, ny],
        thickness: [narrow(part), narrow(part + 1)],
        at: at + (part / parts) * 0.2,
      })
      if (depth > 1 && depth < 4 && part > 0 && random() < 0.7) {
        grow(
          nx,
          ny,
          direction + (random() < 0.5 ? -1 : 1) * between(0.45, 0.9),
          length * between(0.5, 0.7),
          thickness * 0.5,
          depth - 2,
        )
      }
      if (depth <= 2 && random() < 0.4) bloom(nx, ny, at + 0.2, 4 * unit)
      ;[px, py] = [nx, ny]
    }
    if (depth <= 1) {
      bloom(px, py, at + 0.3, 2 * unit)
      return
    }
    for (const side of [-1, 1]) {
      grow(
        px,
        py,
        direction + side * between(0.25, 0.6),
        length * between(0.68, 0.9),
        thickness * 0.62,
        depth - 1,
      )
    }
  }
  const wide = width > height * 1.6
  grow(
    width * (wide ? 1.02 : 1.05),
    height * (wide ? 0.9 : 0.8),
    Math.PI * (wide ? 1.04 : 1.22),
    (wide ? width * 0.22 : height * 0.3) + 4,
    3.4 * Math.max(0.6, unit),
    4,
  )

  const petal = (y: number): Petal => ({
    x: between(0, width * 1.2),
    y,
    speed: between(3.5, 8),
    size: between(0.9, 1.7) * Math.max(0.9, unit),
    angle: between(0, Math.PI),
    spin: between(-2, 2),
    phase: between(0, 7),
    shade: random(),
    push: 0,
  })
  const petals = Array.from(
    { length: Math.round((width * height) / 170) },
    () => petal(between(-height * 0.4, height)),
  )
  let time = still ? GROWTH * 2 : 0

  return {
    step(delta) {
      time += delta
      const wind = 3 + Math.sin(time * 0.5) * 2.5
      for (const item of petals) {
        item.y += item.speed * delta
        item.x +=
          (Math.sin(time * 1.3 + item.phase) * 5 - wind + item.push) * delta
        item.push *= 1 - Math.min(1, delta * 2)
        item.angle += item.spin * delta
        if (item.y > height + 2 || item.x < -3) Object.assign(item, petal(-2))
      }
    },
    touch(x, y) {
      for (const item of petals) {
        const distance = Math.hypot(item.x - x, item.y - y)
        if (distance < 12) item.push += (item.x < x ? -1 : 1) * (14 - distance)
      }
    },
    draw(pixels, palette: Palette) {
      for (let y = 0; y < height; y++) {
        const row = mixRgb(palette.frame, palette.canvas, y / height)
        pixels.rect(0, y, width, 1, row)
      }
      const growth = time / GROWTH
      const moon = Math.min(width, height) * 0.3 * easeOut(clamp(growth))
      const [mx, my] = [width * 0.36, wide ? height * 0.5 : height * 0.3]
      pixels.shape(
        [mx - moon, my - moon, mx + moon, my + moon],
        palette.selected,
        (x, y) => Math.hypot(x - mx, y - my) < moon,
      )
      const wood: Rgb = mixRgb(palette.subtle, palette.accent, 0.25)
      for (const { from, to, thickness, at } of branches) {
        const shown = clamp((growth - at) * 15)
        if (!shown) continue
        const [x1, y1] = from
        const dx = (to[0] - x1) * shown
        const dy = (to[1] - y1) * shown
        const square = dx * dx + dy * dy || 1
        const r = thickness[0]
        pixels.shape(
          [
            Math.min(x1, x1 + dx) - r,
            Math.min(y1, y1 + dy) - r,
            Math.max(x1, x1 + dx) + r,
            Math.max(y1, y1 + dy) + r,
          ],
          wood,
          (x, y) => {
            const along = clamp(((x - x1) * dx + (y - y1) * dy) / square)
            const wide = r + (thickness[1] - r) * along
            return (
              Math.hypot(x - x1 - along * dx, y - y1 - along * dy) <
              Math.max(0.5, wide / 2)
            )
          },
        )
      }
      const pink = (shade: number) =>
        mixRgb(palette.accent, palette.surface, 0.1 + shade * 0.55)
      for (const { x, y, size, angle, at, shade } of flowers) {
        const r = size * easeOut(clamp((growth - at - 0.3) * 2.5))
        if (r < 0.3) continue
        pixels.shape([x - r, y - r, x + r, y + r], pink(shade), (px, py) => {
          const distance = Math.hypot(px - x, py - y)
          const turn = Math.atan2(py - y, px - x) + angle
          // Five petals
          return distance < r * (0.66 + 0.34 * Math.cos(turn * 5))
        })
        pixels.shape(
          [x - 1, y - 1, x + 1, y + 1],
          palette.action,
          (px, py) => Math.hypot(px - x, py - y) < r * 0.2,
        )
      }
      const falling = clamp(growth - 1)
      if (!falling) return
      for (const { x, y, size, angle, shade } of petals) {
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)
        const r = size * 1.3
        pixels.shape(
          [x - r, y - r, x + r, y + r],
          pink(shade),
          (px, py) => {
            const [u, v] = [px - x, py - y]
            return (
              Math.hypot(
                (u * cos + v * sin) / 1.3,
                (v * cos - u * sin) / 0.75,
              ) < size
            )
          },
          falling,
        )
      }
    },
  }
}
