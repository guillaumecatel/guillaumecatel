/**
 * Card: `components/card` of `@guillaumecatel/recipes`, with its header,
 * body and footer parts. The footer holds Button instances.
 */
import { type Draw, property } from '../draw'
import { instanceOf } from './parts'
import { type ComponentDefinition, dependency } from './types'

export const CARD_AXES = {
  variant: ['outline', 'elevated', 'filled'],
  size: ['sm', 'md', 'lg'],
} as const

/** Default width: a card fills its container in the code. */
const WIDTH = 320

async function fillText(
  draw: Draw,
  characters: string,
  options: { name: string; style: string; color: string },
) {
  const text = await draw.text(characters, options)
  text.textAutoResize = 'HEIGHT'
  return text
}

export const card: ComponentDefinition = {
  name: 'Card',
  description:
    'Card. Code: `<Card.Root variant size>` with `Card.Header`, `Card.Title`, `Card.Description`, `Card.Body` and `Card.Footer`.',
  dependencies: ['Button'],
  async build(draw, built) {
    const buttons = dependency<ComponentSetNode>(built, 'Button')

    const set = await draw.variants(
      'Card',
      CARD_AXES,
      async ({ variant, size }) => {
        const root = draw.component({
          name: 'Card',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        root.counterAxisSizingMode = 'FIXED'
        root.resize(WIDTH, root.height)
        draw.padding(root, {
          x: `card.padding.${size}`,
          y: `card.padding.${size}`,
        })
        draw.bind(root, 'itemSpacing', 'card.gap')
        draw.radius(root, 'card.radius')
        if (variant === 'filled') {
          draw.fill(root, 'color.surface.sunken')
        } else {
          draw.fill(root, 'color.surface.default')
          draw.stroke(root, 'color.border.default', 'border-width.sm')
        }
        if (variant === 'elevated') await draw.shadow(root, 'card.shadow')
        if (variant === 'outline') await draw.shadow(root, 'surface.shadow')

        const header = draw.frame({
          name: 'Header',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        draw.bind(header, 'itemSpacing', 'space.3xs')
        const title = await fillText(draw, 'Card title', {
          name: 'Title',
          style: 'typography.heading.sm',
          color: 'color.fg.heading',
        })
        const description = await fillText(draw, 'A short description.', {
          name: 'Description',
          style: 'typography.body.sm',
          color: 'color.fg.muted',
        })

        const body = draw.frame({
          name: 'Body',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        draw.bind(body, 'itemSpacing', 'space.sm')
        const content = await fillText(
          draw,
          'Card content: swap this text for any component.',
          {
            name: 'Content',
            style: 'typography.body.md',
            color: 'color.fg.default',
          },
        )

        const footer = draw.frame({ name: 'Footer', justify: 'MAX' })
        draw.bind(footer, 'itemSpacing', 'space.sm')
        footer.appendChild(
          instanceOf(
            buttons,
            { variant: 'outline', tone: 'neutral', size: 'sm' },
            { Label: 'Cancel' },
          ),
        )
        footer.appendChild(
          instanceOf(
            buttons,
            { variant: 'solid', tone: 'action', size: 'sm' },
            { Label: 'Save' },
          ),
        )

        header.appendChild(title)
        header.appendChild(description)
        body.appendChild(content)
        for (const part of [header, body, footer]) {
          root.appendChild(part)
          part.layoutSizingHorizontal = 'FILL'
        }
        for (const text of [title, description, content]) {
          text.layoutSizingHorizontal = 'FILL'
        }
        return root
      },
    )

    property(set, {
      name: 'Title',
      type: 'TEXT',
      value: 'Card title',
      layer: 'Title',
    })
    property(set, {
      name: 'Description',
      type: 'TEXT',
      value: 'A short description.',
      layer: 'Description',
    })
    property(set, {
      name: 'Content',
      type: 'TEXT',
      value: 'Card content: swap this text for any component.',
      layer: 'Content',
    })
    for (const part of ['Header', 'Body', 'Footer']) {
      property(set, { name: part, type: 'BOOLEAN', value: true, layer: part })
    }
    return set
  },
}
