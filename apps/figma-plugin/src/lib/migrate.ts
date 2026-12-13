/**
 * Renames what earlier versions of the plugin called otherwise. Layers are bound
 * to a collection and its modes by ID: renaming them keeps every binding, where
 * a new collection would leave the layers on the old one.
 */
interface Mode {
  modeId: string
  name: string
}

export interface RenamableCollection {
  name: string
  readonly modes: readonly Mode[]
  renameMode(modeId: string, name: string): void
}

/**
 * `Theme` (light, dark, high-contrast) is now `Scheme`, and `Brand` is now
 * `Theme`: a theme is an identity, with its modes and contrasts.
 */
export function migrateCollections(
  collections: readonly RenamableCollection[],
): void {
  const brand = collections.find((c) => c.name === 'Brand')
  const theme = collections.find((c) => c.name === 'Theme')
  if (theme?.modes.some((mode) => mode.name === 'light')) {
    const highContrast = theme.modes.find((m) => m.name === 'high-contrast')
    if (highContrast) theme.renameMode(highContrast.modeId, 'light-high')
    theme.name = 'Scheme'
  }
  if (brand) {
    for (const { modeId, name } of [...brand.modes]) {
      if (name === 'default') brand.renameMode(modeId, 'bauhaus')
      if (name === 'alt') brand.renameMode(modeId, 'cherry-blossom')
    }
    brand.name = 'Theme'
  }
}
