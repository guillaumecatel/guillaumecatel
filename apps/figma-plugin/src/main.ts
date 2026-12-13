/**
 * Entry point of the plugin. Two commands (Plugins → guillaumecatel):
 *
 * - "Sync tokens": variables, text styles and effect styles;
 * - "Generate components": the same, then the missing components on the
 *   "Components" page, and the "Themes" page previewing every mode;
 * - "Regenerate components": draws every component again and points the
 *   existing instances, in every page, to the new ones.
 */
import { COMPONENTS } from './components'
import { finalize } from './components/parts'
import { Draw } from './draw'
import { previewModes } from './preview'
import { type Library, syncTokens } from './tokens'

const PAGE = 'Components'
/** Space between two components on the page. */
const SPACING = 160

async function componentsPage(): Promise<PageNode> {
  const page =
    figma.root.children.find((p) => p.name === PAGE) ?? figma.createPage()
  page.name = PAGE
  await figma.setCurrentPageAsync(page)
  return page
}

type Main = ComponentNode | ComponentSetNode

/** Marks a component the plugin finished drawing. */
const COMPLETE = 'first-commit:complete'

/** The variant of `next` with the same name as `main`, or its default. */
function counterpart(main: ComponentNode, next: Main): ComponentNode {
  if (next.type === 'COMPONENT') return next
  const same = next.findChild((n) => n.name === main.name)
  return same?.type === 'COMPONENT' ? same : next.defaultVariant
}

/**
 * Points every instance of `previous` (in every page) to the same variant of
 * `next`. Figma keeps the overrides of layers with the same name.
 */
async function swapInstances(previous: Main, next: Main): Promise<number> {
  let swapped = 0
  for (const instance of figma.root.findAllWithCriteria({
    types: ['INSTANCE'],
  })) {
    const main = await instance.getMainComponentAsync()
    if (!main || (main !== previous && main.parent !== previous)) continue
    instance.swapComponent(counterpart(main, next))
    swapped++
  }
  return swapped
}

async function generateComponents(lib: Library, regenerate: boolean) {
  const page = await componentsPage()
  if (regenerate) await figma.loadAllPagesAsync()
  const draw = new Draw(lib)
  const built = new Map<string, Main>()
  const created: string[] = []
  const kept: string[] = []
  let swapped = 0
  const bottom = () =>
    page.children.reduce(
      (max, node) => Math.max(max, node.y + node.height + SPACING),
      0,
    )

  for (const definition of COMPONENTS) {
    const same = page.children.filter(
      (n): n is Main =>
        (n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') &&
        n.name === definition.name,
    )
    // Only a component this plugin finished drawing is kept: one left by a
    // failed run, or drawn by an older version, is drawn again.
    const complete = same.find((n) => n.getPluginData(COMPLETE) === '1')
    if (complete && !regenerate) {
      built.set(definition.name, complete)
      kept.push(definition.name)
      continue
    }
    const existing = complete ?? same[0]
    const y = existing ? existing.y : bottom()
    const before = new Set(page.children)
    const node = await definition.build(draw, built).catch((error: unknown) => {
      // Nothing half drawn stays on the page.
      for (const child of page.children) {
        if (!before.has(child)) child.remove()
      }
      const message = error instanceof Error ? error.message : String(error)
      throw new Error(`${definition.name}: ${message}`)
    })
    finalize(node)
    node.description = definition.description
    node.setPluginData(COMPLETE, '1')
    page.appendChild(node)
    node.x = existing ? existing.x : 0
    node.y = y
    for (const old of same) {
      swapped += await swapInstances(old, node)
      if (old !== existing) old.remove()
    }
    if (existing) {
      existing.remove()
      // The components below move with the new height.
      const shift = node.height - existing.height
      for (const other of page.children) {
        if (other !== node && other.y > y) other.y += shift
      }
    }
    built.set(definition.name, node)
    created.push(definition.name)
  }

  const preview = await previewModes(draw, built)
  await figma.setCurrentPageAsync(page)
  figma.viewport.scrollAndZoomIntoView([...built.values()])
  return { created, kept, swapped, skipped: preview.skipped }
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
