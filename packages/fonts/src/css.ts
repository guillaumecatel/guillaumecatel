import { type FontFaceSource, fontPath } from './families.js'

/**
 * `@font-face` rules of the faces. `base` is the path from the stylesheet to
 * the package root (`..` from `dist/`). Only `woff2` is declared: every
 * browser supporting variable fonts reads it; the `ttf` files are for other
 * tools.
 */
export const fontFaceCss = (
  faces: readonly FontFaceSource[],
  { base = '..', display = 'swap' }: { base?: string; display?: string } = {},
): string =>
  faces
    .map((face) => {
      const weight = Array.isArray(face.weight)
        ? face.weight.join(' ')
        : String(face.weight)
      return [
        '@font-face {',
        `  font-family: "${face.family.name}";`,
        `  src: url("${base}/${fontPath(face, 'woff2')}") format("woff2");`,
        `  font-style: ${face.style};`,
        `  font-weight: ${weight};`,
        `  font-display: ${display};`,
        '}',
      ].join('\n')
    })
    .join('\n\n')
