<script
  lang="ts"
  module
>
  export type ArtworkKind =
    | 'orbit'
    | 'grid'
    | 'bars'
    | 'arcs'
    | 'waves'
    | 'blocks'
    | 'sphere'
    | 'package'

  export const ARTWORK_KINDS: readonly ArtworkKind[] = [
    'orbit',
    'grid',
    'bars',
    'arcs',
    'waves',
    'blocks',
    'sphere',
    'package',
  ]

  /** Deterministic pseudo-random numbers (mulberry32), so a seed always draws the same artwork. */
  function random(seed: number) {
    let state = seed >>> 0
    return () => {
      state = (state + 0x6d2b79f5) >>> 0
      let next = state
      next = Math.imul(next ^ (next >>> 15), next | 1)
      next ^= next + Math.imul(next ^ (next >>> 7), next | 61)
      return ((next ^ (next >>> 14)) >>> 0) / 4294967296
    }
  }
</script>

<script lang="ts">
  /**
   * Generative monochrome artwork, standing in for photography in the
   * examples: covers, thumbnails, artworks, packshots. It is drawn with the
   * foreground color on the sunken surface, so it follows the theme. Give it
   * a `label` when it conveys content; it is decorative otherwise.
   */
  interface Props {
    seed: number
    kind?: ArtworkKind
    /** Accessible name. Without it, the artwork is hidden from assistive technologies. */
    label?: string
    /** `viewBox` ratio, width / height. */
    ratio?: number
    class?: string
  }

  let { seed, kind, label, ratio = 1, class: className = '' }: Props = $props()

  const W = 100
  const H = $derived(Math.round(W / ratio))
  const shape = $derived(kind ?? ARTWORK_KINDS[seed % ARTWORK_KINDS.length])
  const id = $props.id()

  /** Every primitive the kinds are drawn with: opacity is the tone of the ink. */
  type Mark =
    | {
        type: 'circle'
        cx: number
        cy: number
        r: number
        tone: number
        stroke?: number
      }
    | { type: 'rect'; x: number; y: number; w: number; h: number; tone: number }
    | { type: 'path'; d: string; tone: number; stroke?: number }

  const marks = $derived.by((): Mark[] => {
    const rand = random(seed * 7919 + 17)
    const h = H
    const between = (min: number, max: number) => min + rand() * (max - min)
    switch (shape) {
      case 'orbit': {
        const cx = between(30, 70)
        const cy = between(h * 0.3, h * 0.7)
        return Array.from({ length: 9 }, (_, index) => ({
          type: 'circle' as const,
          cx: cx + index * between(-1.5, 1.5),
          cy: cy + index * between(-1, 1),
          r: 6 + index * between(5, 7),
          tone: 0.9 - index * 0.08,
          stroke: 0.6,
        }))
      }
      case 'grid': {
        const step = 10
        const marks: Mark[] = []
        for (let x = step / 2; x < W; x += step) {
          for (let y = step / 2; y < h; y += step) {
            const r = rand()
            marks.push({
              type: 'circle',
              cx: x,
              cy: y,
              r: r * r * 4.2 + 0.4,
              tone: 0.85,
            })
          }
        }
        return marks
      }
      case 'bars': {
        const marks: Mark[] = []
        let x = 0
        while (x < W) {
          const w = between(1, 9)
          if (rand() > 0.35) {
            marks.push({
              type: 'rect',
              x,
              y: 0,
              w,
              h,
              tone: between(0.15, 0.95),
            })
          }
          x += w + between(0.5, 4)
        }
        return marks
      }
      case 'arcs': {
        const size = W / 2
        const marks: Mark[] = []
        for (let col = 0; col < 2; col++) {
          for (let row = 0; row * size < h; row++) {
            const x = col * size
            const y = row * size
            const corner = Math.floor(rand() * 4)
            const cx = x + (corner % 2) * size
            const cy = y + Math.floor(corner / 2) * size
            const sweep = corner === 0 || corner === 3 ? 0 : 1
            const start =
              corner % 2 === 0 ? `${cx + size} ${cy}` : `${cx - size} ${cy}`
            const end = corner < 2 ? `${cx} ${cy + size}` : `${cx} ${cy - size}`
            marks.push({
              type: 'path',
              d: `M${cx} ${cy}L${start}A${size} ${size} 0 0 ${sweep} ${end}Z`,
              tone: [0.9, 0.55, 0.25][Math.floor(rand() * 3)] ?? 0.9,
            })
          }
        }
        return marks
      }
      case 'waves': {
        const amplitude = between(3, 8)
        const frequency = between(0.05, 0.12)
        const phase = rand() * Math.PI * 2
        return Array.from({ length: Math.ceil(h / 4) + 4 }, (_, line) => {
          const y0 = line * 4 - 6
          const points = Array.from({ length: 26 }, (_, step) => {
            const x = step * 4
            const y =
              y0 +
              Math.sin(x * frequency + phase + line * 0.18) *
                amplitude *
                Math.sin((line / (h / 4)) * Math.PI)
            return `${x} ${y.toFixed(2)}`
          })
          return {
            type: 'path' as const,
            d: `M${points.join('L')}`,
            tone: 0.8,
            stroke: 0.5,
          }
        })
      }
      case 'blocks':
        return Array.from({ length: 6 }, () => ({
          type: 'rect' as const,
          x: between(-10, 70),
          y: between(-10, h - 30),
          w: between(20, 55),
          h: between(20, h * 0.6),
          tone: between(0.15, 0.85),
        }))
      case 'sphere':
        return [
          {
            type: 'circle',
            cx: between(40, 60),
            cy: h * between(0.42, 0.58),
            r: Math.min(W, h) * between(0.28, 0.36),
            tone: 1,
          },
        ]
      case 'package': {
        const w = between(38, 46)
        const x = (W - w) / 2
        const top = h * 0.16
        const bottom = h * 0.86
        const fold = between(5, 8)
        return [
          {
            type: 'rect',
            x,
            y: top + fold,
            w,
            h: bottom - top - fold,
            tone: 0.9,
          },
          {
            type: 'path',
            d: `M${x} ${top + fold}L${x + fold} ${top}H${x + w - fold}L${x + w} ${top + fold}Z`,
            tone: 0.6,
          },
          {
            type: 'rect',
            x: x + w * 0.18,
            y: top + (bottom - top) * 0.45,
            w: w * 0.64,
            h: (bottom - top) * 0.22,
            tone: 0.12,
          },
        ]
      }
    }
    return []
  })
</script>

<svg
  viewBox="0 0 {W} {H}"
  preserveAspectRatio="xMidYMid slice"
  class="block bg-surface-sunken text-fg {className}"
  role={label ? 'img' : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : 'true'}
  focusable="false"
>
  {#if shape === 'sphere'}
    <defs>
      <radialGradient
        id="{id}-light"
        cx="0.35"
        cy="0.3"
        r="0.75"
      >
        <stop
          offset="0"
          stop-color="currentColor"
          stop-opacity="0.08"
        />
        <stop
          offset="1"
          stop-color="currentColor"
          stop-opacity="0.95"
        />
      </radialGradient>
    </defs>
  {/if}
  {#each marks as mark, index (index)}
    {#if mark.type === 'circle'}
      <circle
        cx={mark.cx}
        cy={mark.cy}
        r={mark.r}
        fill={mark.stroke
          ? 'none'
          : shape === 'sphere'
            ? `url(#${id}-light)`
            : 'currentColor'}
        stroke={mark.stroke ? 'currentColor' : undefined}
        stroke-width={mark.stroke}
        opacity={mark.tone}
      />
    {:else if mark.type === 'rect'}
      <rect
        x={mark.x}
        y={mark.y}
        width={mark.w}
        height={mark.h}
        fill="currentColor"
        opacity={mark.tone}
      />
    {:else}
      <path
        d={mark.d}
        fill={mark.stroke ? 'none' : 'currentColor'}
        stroke={mark.stroke ? 'currentColor' : undefined}
        stroke-width={mark.stroke}
        opacity={mark.tone}
      />
    {/if}
  {/each}
</svg>
