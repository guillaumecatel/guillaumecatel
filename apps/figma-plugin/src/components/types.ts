import type { Draw } from '../draw'

/** Components generated before, by name: a card uses the button. */
export type Built = ReadonlyMap<string, ComponentNode | ComponentSetNode>

export interface ComponentDefinition {
  /** Name of the component (set), as in Storybook (`Components/<Name>`). */
  name: string
  /** Shown in Figma's component description. */
  description: string
  /** Components this one is composed of. */
  dependencies?: string[]
  build(draw: Draw, built: Built): Promise<ComponentNode | ComponentSetNode>
}

/** The built component of a dependency. */
export function dependency<T extends ComponentNode | ComponentSetNode>(
  built: Built,
  name: string,
): T {
  const node = built.get(name)
  if (!node) throw new Error(`${name} must be built first`)
  return node as T
}
