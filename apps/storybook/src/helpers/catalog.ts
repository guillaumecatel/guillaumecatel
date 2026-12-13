import {
  isExportStory,
  sanitize,
  storyNameFromExport,
  toId,
} from 'storybook/internal/csf'

/** A story file, as `import.meta.glob` loads it. */
export interface StoryModule {
  default: {
    title: string
    parameters?: { docs?: { description?: { component?: string } } }
  }
  [exportName: string]: unknown
}

/** A card of the catalog: one story file. */
export interface Entry {
  name: string
  group: string
  description: string
  /** First story of the file, shown as the preview. */
  storyId: string
  docsId: string
  stories: number
  /** `@guillaumecatel/svelte/<module>` imported by the story file (`components/badge`). */
  modules: string[]
}

/** Modules imported by a story source (`components/badge`, `layout/box`). */
export const importedModules = (source: string): string[] =>
  [...source.matchAll(/from '@guillaumecatel\/svelte\/([\w/-]+)'/g)].flatMap(
    (match) => match[1] ?? [],
  )

/**
 * Modules of the library from the paths of their `index.ts`
 * (`…/packages/svelte/src/layout/box/index.ts` → `layout/box`).
 */
export const libraryModules = (paths: string[]): string[] =>
  paths.map((path) =>
    path
      .replace(/^.*\/packages\/svelte\/src\//, '')
      .replace(/\/index\.ts$/, ''),
  )

/** Modules no story file imports. */
export const uncovered = (
  modules: string[],
  sources: Record<string, string>,
): string[] => {
  const covered = new Set(Object.values(sources).flatMap(importedModules))
  return modules.filter((name) => !covered.has(name))
}

/** The cards of story files, by name. */
export function catalogEntries(
  modules: Record<string, StoryModule>,
  sources: Record<string, string>,
): Entry[] {
  return Object.entries(modules)
    .map(([path, module]) => {
      const { title, parameters } = module.default
      const exports = Object.keys(module).filter((key) =>
        isExportStory(
          key,
          module.default as Parameters<typeof isExportStory>[1],
        ),
      )
      return {
        name: title.split('/').at(-1) ?? title,
        group: title.split('/')[0] ?? title,
        description: parameters?.docs?.description?.component ?? '',
        storyId: toId(title, storyNameFromExport(exports[0] ?? 'default')),
        docsId: `${sanitize(title)}--docs`,
        stories: exports.length,
        modules: importedModules(sources[path] ?? ''),
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}

/**
 * Previews are the stories themselves, in Storybook's iframe: `embed=true`
 * renders them without running their play function. The test runner does
 * not serve that iframe, so tests check the cards only.
 */
export const canPreview = () =>
  typeof window !== 'undefined' &&
  window.location.pathname.endsWith('iframe.html')

/** Toolbar globals, forwarded to the previews so they match the page. */
export const previewUrl = (
  storyId: string,
  globals: Record<string, unknown>,
) => {
  const forwarded = ['theme', 'mode', 'contrast', 'density', 'motion']
    .filter((name) => typeof globals[name] === 'string')
    .map((name) => `${name}:${globals[name]}`)
    .join(';')
  return `iframe.html?id=${storyId}&viewMode=story&embed=true${forwarded ? `&globals=${forwarded}` : ''}`
}
