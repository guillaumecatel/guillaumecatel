/** Color math of the themes: OKLCH values, sRGB gamut and WCAG contrast. */

/** DTCG color value. */
export interface ColorValue {
  colorSpace: string
  components: readonly number[]
  alpha?: number
}

type Rgb = [number, number, number]

/** Linear sRGB channels, out of 0–1 for a color outside of sRGB. */
export function linearRgb({ colorSpace, components }: ColorValue): Rgb {
  if (colorSpace === 'srgb') {
    return components.map((c) =>
      c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
    ) as Rgb
  }
  if (colorSpace !== 'oklch') {
    throw new Error(`Unsupported color space: ${colorSpace}`)
  }
  // OKLCH → OKLab → LMS → linear sRGB (Björn Ottosson).
  const [L = 0, C = 0, H = 0] = components
  const a = C * Math.cos((H * Math.PI) / 180)
  const b = C * Math.sin((H * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
}

const luminance = (color: ColorValue) => {
  const [r, g, b] = linearRgb(color)
  return Math.max(0, 0.2126 * r + 0.7152 * g + 0.0722 * b)
}

/** WCAG 2 contrast ratio, from 1 to 21. */
export function contrastRatio(a: ColorValue, b: ColorValue): number {
  const [l1, l2] = [luminance(a), luminance(b)]
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

const TOLERANCE = 1e-4

const inSrgb = (lightness: number, chroma: number, hue: number) =>
  linearRgb({
    colorSpace: 'oklch',
    components: [lightness, chroma, hue],
  }).every((c) => c >= -TOLERANCE && c <= 1 + TOLERANCE)

/** The chroma, lowered until every screen can show the color. */
export function fitChroma(lightness: number, chroma: number, hue: number) {
  if (inSrgb(lightness, chroma, hue)) return chroma
  let low = 0
  let high = chroma
  for (let i = 0; i < 16; i++) {
    const middle = (low + high) / 2
    if (inSrgb(lightness, middle, hue)) low = middle
    else high = middle
  }
  return low
}
