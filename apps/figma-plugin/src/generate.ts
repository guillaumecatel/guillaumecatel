/**
 * Draws the components on their page, dependencies first. Those already there
 * are kept, unless they are all drawn again or one lacks what another needs.
 */
import { finalize, OutdatedComponent } from './components/parts'
import type { ComponentDefinition } from './components/types'
import type { Draw } from './draw'
import { type Main, placeOf, replaceMains } from './replace'

/** Marks a component the plugin finished drawing. */
const COMPLETE = 'first-commit:complete'

const isMain = (node: SceneNode): node is Main =>
  node.type === 'COMPONENT' || node.type === 'COMPONENT_SET'

/** Draws a component; nothing half drawn stays on the page if it fails. */
async function buildClean(
  page: PageNode,
  definition: ComponentDefinition,
  draw: Draw,
  built: Map<string, Main>,
) {
  const before = new Set(page.children.map((child) => child.id))
  return definition.build(draw, built).catch((error: unknown) => {
    for (const child of page.children) {
      if (!before.has(child.id)) child.remove()
    }
    if (error instanceof OutdatedComponent) throw error
    const message = error instanceof Error ? error.message : String(error)
    throw new Error(`${definition.name}: ${message}`)
  })
}

export async function drawComponents(
  page: PageNode,
  draw: Draw,
  {
    definitions,
    regenerate,
  }: { definitions: readonly ComponentDefinition[]; regenerate: boolean },
) {
  const built = new Map<string, Main>()
  const created: string[] = []
  const kept = new Set<string>()
  let swapped = 0

  const sameName = (name: string) =>
    page.children.filter((n): n is Main => isMain(n) && n.name === name)
  // A component left by a failed run is not complete: it is drawn again.
  const completeOf = (same: Main[]) =>
    same.find((n) => n.getPluginData(COMPLETE) === '1')

  /** Builds a component, after drawing again the outdated ones it needs. */
  async function build(definition: ComponentDefinition): Promise<Main> {
    try {
      return await buildClean(page, definition, draw, built)
    } catch (error) {
      if (!(error instanceof OutdatedComponent)) throw error
      const outdated = definitions.find((d) => d.name === error.component)
      // Drawn in this run and still lacking it: the plugin itself is wrong.
      if (!outdated || !kept.delete(outdated.name)) {
        throw new Error(`${definition.name}: ${error.message}`)
      }
      await drawOne(outdated)
      return build(definition)
    }
  }

  async function drawOne(definition: ComponentDefinition) {
    const same = sameName(definition.name)
    const existing = completeOf(same) ?? same[0]
    const at = placeOf(page, existing)
    const node = await build(definition)
    finalize(node)
    node.description = definition.description
    node.setPluginData(COMPLETE, '1')
    page.appendChild(node)
    swapped += await replaceMains(page, node, { same, existing, at })
    built.set(definition.name, node)
    created.push(definition.name)
  }

  for (const definition of definitions) {
    const complete = completeOf(sameName(definition.name))
    if (complete && !regenerate) {
      built.set(definition.name, complete)
      kept.add(definition.name)
    } else {
      await drawOne(definition)
    }
  }
  return { built, created, kept: [...kept], swapped }
}
