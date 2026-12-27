/**
 * Puts a component drawn again in the place of the one it replaces: same
 * position on the page, and the instances of the file point to the new one.
 */
export type Main = ComponentNode | ComponentSetNode

/** Space between two components on the page. */
const SPACING = 160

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
  // The instances may be in a page not open yet: Figma refuses to search it.
  await figma.loadAllPagesAsync()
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

/** Where a component goes: in the place of the one it redraws, else below all. */
export function placeOf(page: PageNode, existing: SceneNode | undefined) {
  if (existing) return { x: existing.x, y: existing.y }
  const bottom = page.children.reduce(
    (max, node) => Math.max(max, node.y + node.height + SPACING),
    0,
  )
  return { x: 0, y: bottom }
}

/** The components below a redrawn one move with its new height. */
function shiftBelow(page: PageNode, node: SceneNode, shift: number) {
  for (const other of page.children) {
    if (other !== node && other.y > node.y) other.y += shift
  }
}

/**
 * Replaces the components of the same name by `node`, already in the page.
 * `existing` is the one whose place it takes. Returns the instances updated.
 */
export async function replaceMains(
  page: PageNode,
  node: Main,
  {
    same,
    existing,
    at,
  }: {
    same: readonly Main[]
    existing: Main | undefined
    at: { x: number; y: number }
  },
): Promise<number> {
  node.x = at.x
  node.y = at.y
  // Read first: Figma refuses to read a node once it is removed.
  const shift = existing ? node.height - existing.height : 0
  let swapped = 0
  for (const old of same) {
    swapped += await swapInstances(old, node)
    old.remove()
  }
  if (existing) shiftBelow(page, node, shift)
  return swapped
}
