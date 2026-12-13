/**
 * Placeholder icon. The components are icon-agnostic, as in the code: a slot
 * holds this placeholder, to swap with an icon (Lucide in the examples).
 */
import type { Draw } from '../draw'
import type { ComponentDefinition } from './types'

/** Icons are drawn on a 24px grid with a 2px stroke, like Lucide. */
const GRID = 24
const STROKE = 2

export const icon: ComponentDefinition = {
  name: 'Icon',
  description:
    'Icon placeholder. Swap it with an icon (Lucide plugin) through the icon property of the components.',
  async build(draw) {
    const component = figma.createComponent()
    component.name = 'Icon'
    component.resize(GRID, GRID)
    component.fills = []
    const circle = figma.createEllipse()
    circle.name = 'Shape'
    circle.resize(GRID - 6, GRID - 6)
    circle.x = 3
    circle.y = 3
    circle.fills = []
    circle.strokes = [draw.paint('color.fg.default')]
    circle.strokeWeight = STROKE
    circle.dashPattern = [3, 3]
    circle.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }
    component.appendChild(circle)
    return component
  },
}

/** Instance of the icon, sized and colored by tokens. */
export function iconInstance(
  draw: Draw,
  main: ComponentNode,
  {
    name = 'Icon',
    size,
    color,
  }: { name?: string; size: string; color: string },
): InstanceNode {
  const instance = main.createInstance()
  instance.name = name
  draw.size(instance, size)
  for (const node of instance.findAll((n) => 'strokes' in n)) {
    const shape = node as MinimalStrokesMixin
    if (Array.isArray(shape.strokes) && shape.strokes.length > 0) {
      shape.strokes = [draw.paint(color)]
    }
  }
  return instance
}
