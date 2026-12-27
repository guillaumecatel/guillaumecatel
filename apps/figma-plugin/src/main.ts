/**
 * Entry point of the plugin. Two commands (Plugins → guillaumecatel):
 *
 * - "Sync tokens": variables, text styles and effect styles;
 * - "Generate components": the same, then the missing components on the
 *   "Components" page (and the outdated ones they need), and the "Themes" page
 *   previewing every mode;
 * - "Regenerate components": draws every component again and points the
 *   existing instances, in every page, to the new ones.
 */
import { COMPONENTS } from './components'
import { Draw } from './draw'
import { drawComponents } from './generate'
import { previewModes } from './preview'
import { type Library, syncTokens } from './tokens'

const PAGE = 'Components'

async function componentsPage(): Promise<PageNode> {
  const page =
    figma.root.children.find((p) => p.name === PAGE) ?? figma.createPage()
  page.name = PAGE
  await figma.setCurrentPageAsync(page)
  return page
}

async function generateComponents(lib: Library, regenerate: boolean) {
  const page = await componentsPage()
  const draw = new Draw(lib)
  const { built, ...drawn } = await drawComponents(page, draw, {
    definitions: COMPONENTS,
    regenerate,
  })
  const preview = await previewModes(draw, built)
  await figma.setCurrentPageAsync(page)
  figma.viewport.scrollAndZoomIntoView([...built.values()])
  return { ...drawn, skipped: preview.skipped }
}

function report(lib: Library, summary: string) {
  for (const warning of lib.warnings) console.warn(warning)
  const modes =
    lib.refusedModes.length > 0
      ? ` · Figma refused the modes ${lib.refusedModes.join(', ')}: a Starter plan allows one mode per collection, so themes and density cannot switch`
      : ''
  const warnings =
    lib.warnings.length > 0
      ? ` · ${lib.warnings.length} warning(s), see the console`
      : ''
  figma.closePlugin(`${summary}${modes}${warnings}`)
}

async function run() {
  const lib = await syncTokens()
  if (figma.command === 'components' || figma.command === 'regenerate') {
    const { created, kept, swapped } = await generateComponents(
      lib,
      figma.command === 'regenerate',
    )
    report(
      lib,
      [
        created.length > 0 ? `Drawn: ${created.join(', ')}` : '',
        kept.length > 0 ? `Kept: ${kept.join(', ')}` : '',
        swapped > 0 ? `${swapped} instance(s) updated` : '',
      ]
        .filter(Boolean)
        .join(' · '),
    )
    return
  }
  report(lib, 'Variables and styles synced with the design tokens')
}

run().catch((error: unknown) => {
  console.error(error)
  figma.closePlugin(
    `Error: ${error instanceof Error ? error.message : String(error)}`,
  )
})
