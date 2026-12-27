import { strToU8, zipSync } from 'fflate'

import {
  formatJson,
  resolverContext,
  type ThemeFiles,
} from '@guillaumecatel/design-tokens/theme'

/** Zip of a theme folder, to extract in `packages/design-tokens/src/themes`. */
export const themeArchive = (name: string, theme: ThemeFiles): Blob =>
  new Blob(
    [
      // Copied: the type of fflate allows shared buffers, which Blob refuses.
      new Uint8Array(
        zipSync(
          Object.fromEntries(
            Object.entries(theme).map(([file, tree]) => [
              `${name}/${file}`,
              strToU8(formatJson(tree)),
            ]),
          ),
        ),
      ),
    ],
    { type: 'application/zip' },
  )

/** Context to paste in the `theme` modifier of `tokens.resolver.json`. */
export const resolverSnippet = (name: string, theme: ThemeFiles): string =>
  formatJson(resolverContext(name, theme))
    .trimEnd()
    .split('\n')
    .slice(1, -1)
    .map((line) => line.slice(2))
    .join('\n')

export function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  // The browser reads the file after the click.
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
