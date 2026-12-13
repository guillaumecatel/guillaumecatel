/**
 * Font lookup: a text style names a family and a numeric weight, Figma loads a
 * family and a style name ("Medium", "Semi Bold"…), which vary by foundry.
 */

/** Style names of each weight, as foundries spell them. */
const WEIGHT_STYLES: Record<number, string[]> = {
  100: ['Thin', 'Hairline'],
  200: ['ExtraLight', 'Extra Light', 'UltraLight', 'Ultra Light'],
  300: ['Light'],
  400: ['Regular', 'Normal', 'Book', 'Roman'],
  500: ['Medium'],
  600: ['SemiBold', 'Semi Bold', 'Semibold', 'DemiBold', 'Demi Bold'],
  700: ['Bold'],
  800: ['ExtraBold', 'Extra Bold', 'UltraBold', 'Ultra Bold', 'Heavy'],
  900: ['Black', 'Heavy'],
}

const normalize = (style: string) => style.toLowerCase().replaceAll(' ', '')

/**
 * Style of `weight` among the `available` styles of a family, or the closest
 * weight available. Italic styles are left out.
 */
export function styleForWeight(
  weight: number,
  available: readonly string[],
): string | undefined {
  const upright = available.filter((style) => !/italic|oblique/i.test(style))
  const weights = Object.keys(WEIGHT_STYLES)
    .map(Number)
    .sort((a, b) => Math.abs(a - weight) - Math.abs(b - weight) || b - a)
  for (const candidate of weights) {
    const names = (WEIGHT_STYLES[candidate] ?? []).map(normalize)
    const found = upright.find((style) => names.includes(normalize(style)))
    if (found) return found
  }
  return upright[0]
}

/** Family → style names, from `figma.listAvailableFontsAsync()`. */
export function fontIndex(fonts: readonly { fontName: FontName }[]) {
  const index = new Map<string, string[]>()
  for (const { fontName } of fonts) {
    const styles = index.get(fontName.family) ?? []
    styles.push(fontName.style)
    index.set(fontName.family, styles)
  }
  return index
}
