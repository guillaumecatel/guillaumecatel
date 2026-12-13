/**
 * "Themes" page: the default variant of every component in each combination
 * of the Scheme (mode and contrast) and Density modes. It shows at a glance whether the modes
 * follow the tokens. The page is generated: its previews are replaced on
 * every run, other layers are kept.
 */
import { figmaTokens } from '@guillaumecatel/design-tokens/figma'

import type { Draw } from './draw'

const PAGE = 'Themes'
/** Marks the frames this module owns. */
const MARK = 'first-commit:preview'
/** Width of a preview frame: its components wrap. */
const WIDTH = 960
const SPACING = 80

/** Modifier collections previewed, every mode of each. */
const AXES = ['Scheme', 'Density'] as const

export interface PreviewResult {
  /** Combinations left out because a mode is missing. */
  skipped: string[]
}

function instanceOf(node: ComponentNode | ComponentSetNode): InstanceNode {
  return node.type === 'COMPONENT_SET'
    ? node.defaultVariant.createInstance()
    : node.createInstance()
}

function modeNames(collection: VariableCollection): string[] {
  return collection.modes.map((mode) => mode.name)
}

export async function previewModes(
  draw: Draw,
  components: ReadonlyMap<string, ComponentNode | ComponentSetNode>,
): Promise<PreviewResult> {
  const page =
    figma.root.children.find((p) => p.name === PAGE) ?? figma.createPage()
  page.name = PAGE
  await page.loadAsync()
  for (const node of page.children) {
    if (node.getPluginData(MARK)) node.remove()
  }

  const scheme = draw.lib.collection(AXES[0])
  const density = draw.lib.collection(AXES[1])
  const skipped: string[] = []
  for (const axis of AXES) {
    const available = modeNames(draw.lib.collection(axis))
    const expected =
      figmaTokens.collections.find((c) => c.name === axis)?.modes ?? []
    for (const mode of expected) {
      if (!available.includes(mode)) skipped.push(`${axis}/${mode}`)
    }
  }

  let y = 0
  for (const densityMode of modeNames(density)) {
    let x = 0
    let rowHeight = 0
    for (const schemeMode of modeNames(scheme)) {
      const frame = draw.frame({
        name: `${schemeMode} · ${densityMode}`,
        direction: 'VERTICAL',
        align: 'MIN',
      })
      frame.setPluginData(MARK, '1')
      page.appendChild(frame)
      frame.counterAxisSizingMode = 'FIXED'
      frame.resize(WIDTH, frame.height)
      draw.fill(frame, 'color.bg.canvas')
      draw.padding(frame, { x: 'space.2xl', y: 'space.2xl' })
      draw.bind(frame, 'itemSpacing', 'space.xl')
      draw.radius(frame, 'surface.radius')
      for (const [collection, mode] of [
        [scheme, schemeMode],
        [density, densityMode],
      ] as const) {
        const modeId = collection.modes.find((m) => m.name === mode)?.modeId
        if (modeId)
          frame.setExplicitVariableModeForCollection(collection, modeId)
      }

      frame.appendChild(
        await draw.text(`Scheme: ${schemeMode} · Density: ${densityMode}`, {
          name: 'Title',
          style: 'typography.heading.sm',
          color: 'color.fg.default',
        }),
      )
      const grid = draw.frame({ name: 'Components', align: 'MIN' })
      grid.layoutWrap = 'WRAP'
      draw.bind(grid, 'itemSpacing', 'space.lg')
      draw.bind(grid, 'counterAxisSpacing', 'space.lg')
      frame.appendChild(grid)
      grid.layoutSizingHorizontal = 'FILL'
      for (const [name, node] of components) {
        if (name === 'Icon') continue
        grid.appendChild(instanceOf(node))
      }

      frame.x = x
      frame.y = y
      x += WIDTH + SPACING
      rowHeight = Math.max(rowHeight, frame.height)
    }
    y += rowHeight + SPACING
  }
  return { skipped }
}
