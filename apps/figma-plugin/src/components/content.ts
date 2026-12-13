/**
 * Content: Text, Heading, Image, Item, Table, Media card, Carousel, Marquee,
 * QR code, Timer and App shell.
 */
import type { Draw } from '../draw'
import { property } from '../draw'
import { iconInstance } from './icon'
import { grow, instanceOf } from './parts'
import { type ComponentDefinition, dependency } from './types'

// ---------------------------------------------------------------- Typography

const TEXT_VARIANTS = {
  'body-lg': 'typography.body.lg',
  'body-md': 'typography.body.md',
  'body-sm': 'typography.body.sm',
  'action-lg': 'typography.action.lg',
  'action-md': 'typography.action.md',
  'action-sm': 'typography.action.sm',
  'label-lg': 'typography.label.lg',
  'label-md': 'typography.label.md',
  'label-sm': 'typography.label.sm',
  caption: 'typography.caption',
  overline: 'typography.overline',
  'code-xl': 'typography.code.xl',
  'code-md': 'typography.code.md',
  'code-sm': 'typography.code.sm',
} as const

const TEXT_TONES = {
  default: 'color.fg.default',
  muted: 'color.fg.muted',
  subtle: 'color.fg.subtle',
  accent: 'color.accent.fg',
  danger: 'color.danger.fg',
  warning: 'color.warning.fg',
  success: 'color.success.fg',
  info: 'color.info.fg',
} as const

export const text: ComponentDefinition = {
  name: 'Text',
  description:
    'Text in a typography style and a tone. Code: `<Text variant tone>`.',
  async build(draw) {
    const set = await draw.variants(
      'Text',
      {
        variant: Object.keys(TEXT_VARIANTS) as (keyof typeof TEXT_VARIANTS)[],
        tone: Object.keys(TEXT_TONES) as (keyof typeof TEXT_TONES)[],
      },
      async ({ variant, tone }) => {
        const root = draw.component({ name: 'Text' })
        root.appendChild(
          await draw.text('The quick brown fox', {
            name: 'Text',
            style: TEXT_VARIANTS[variant as keyof typeof TEXT_VARIANTS],
            color: TEXT_TONES[tone as keyof typeof TEXT_TONES],
          }),
        )
        return root
      },
    )
    property(set, {
      name: 'Text',
      type: 'TEXT',
      value: 'The quick brown fox',
      layer: 'Text',
    })
    return set
  },
}

const HEADING_SIZES = {
  'display-xl': 'typography.display-xl',
  'display-lg': 'typography.display-lg',
  display: 'typography.display',
  '2xl': 'typography.heading.2xl',
  xl: 'typography.heading.xl',
  lg: 'typography.heading.lg',
  md: 'typography.heading.md',
  sm: 'typography.heading.sm',
  xs: 'typography.heading.xs',
} as const

export const heading: ComponentDefinition = {
  name: 'Heading',
  description:
    'Heading. Code: `<Heading size>` (responsive sizes in the code).',
  async build(draw) {
    const set = await draw.variants(
      'Heading',
      { size: Object.keys(HEADING_SIZES) as (keyof typeof HEADING_SIZES)[] },
      async ({ size }) => {
        const root = draw.component({ name: 'Heading' })
        root.appendChild(
          await draw.text('Heading', {
            name: 'Text',
            style: HEADING_SIZES[size as keyof typeof HEADING_SIZES],
            color: 'color.fg.default',
          }),
        )
        return root
      },
    )
    property(set, {
      name: 'Text',
      type: 'TEXT',
      value: 'Heading',
      layer: 'Text',
    })
    return set
  },
}

// ---------------------------------------------------------------- Media

/** Aspect ratios of the Image component: structure, not tokens. */
const RATIOS = {
  square: [1, 1],
  landscape: [4, 3],
  portrait: [3, 4],
  video: [16, 9],
} as const

export const image: ComponentDefinition = {
  name: 'Image',
  description:
    'Image frame. Code: `<Image ratio shape>`: add the picture as an image fill.',
  async build(draw) {
    const width = 240
    return draw.variants(
      'Image',
      {
        ratio: Object.keys(RATIOS) as (keyof typeof RATIOS)[],
        shape: ['square', 'rounded', 'circle'],
      },
      async ({ ratio, shape }) => {
        const [w, h] = RATIOS[ratio as keyof typeof RATIOS]
        const root = draw.component({ name: 'Image' })
        root.primaryAxisSizingMode = 'FIXED'
        root.counterAxisSizingMode = 'FIXED'
        root.resize(width, (width * h) / w)
        draw.fill(root, 'color.surface.sunken')
        if (shape !== 'square') {
          draw.radius(
            root,
            shape === 'circle' ? 'radius.full' : 'element.radius',
          )
        }
        return root
      },
    )
  },
}

export const item: ComponentDefinition = {
  name: 'Item',
  description:
    'Media object: thumbnail, title, description, actions. Code: `<Item.Root interactive current padding>`.',
  dependencies: ['Icon', 'Avatar'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const avatars = dependency<ComponentSetNode>(built, 'Avatar')
    const set = await draw.variants(
      'Item',
      { state: ['default', 'hover', 'pressed', 'current'] },
      async ({ state }) => {
        const root = draw.component({ name: 'Item' })
        root.primaryAxisSizingMode = 'FIXED'
        root.resize(320, root.height)
        draw.padding(root, { x: 'space.2xs', y: 'space.2xs' })
        draw.bind(root, 'itemSpacing', 'space.sm')
        draw.radius(root, 'item.radius')
        draw.fill(
          root,
          state === 'hover'
            ? 'color.neutral.subtle'
            : state === 'pressed' || state === 'current'
              ? 'color.neutral.subtle-hover'
              : undefined,
        )
        const media = instanceOf(avatars, { size: 'md' }, { Initials: 'ND' })
        media.name = 'Media'
        root.appendChild(media)
        const content = draw.frame({
          name: 'Content',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        content.appendChild(
          grow(
            await draw.text('Night drive', {
              name: 'Title',
              style: 'typography.body.sm',
              color: 'color.fg.default',
            }),
          ),
        )
        content.appendChild(
          grow(
            await draw.text('Nora Kim', {
              name: 'Description',
              style: 'typography.caption',
              color: 'color.fg.muted',
            }),
          ),
        )
        root.appendChild(content)
        content.layoutSizingHorizontal = 'FILL'
        for (const child of content.children) {
          ;(child as TextNode).layoutSizingHorizontal = 'FILL'
        }
        const actions = draw.frame({ name: 'Actions' })
        draw.bind(actions, 'itemSpacing', 'space.xs')
        actions.appendChild(
          iconInstance(draw, icon, {
            name: 'Action',
            size: 'size.icon.sm',
            color: 'color.fg.muted',
          }),
        )
        root.appendChild(actions)
        return root
      },
      {
        interactions: [
          {
            trigger: 'ON_HOVER',
            when: { state: 'default' },
            set: { state: 'hover' },
          },
          {
            trigger: 'ON_PRESS',
            when: { state: 'hover' },
            set: { state: 'pressed' },
          },
        ],
      },
    )
    property(set, {
      name: 'Title',
      type: 'TEXT',
      value: 'Night drive',
      layer: 'Title',
    })
    property(set, {
      name: 'Description',
      type: 'TEXT',
      value: 'Nora Kim',
      layer: 'Description',
    })
    property(set, {
      name: 'Media',
      type: 'BOOLEAN',
      value: true,
      layer: 'Media',
    })
    property(set, {
      name: 'Actions',
      type: 'BOOLEAN',
      value: true,
      layer: 'Actions',
    })
    return set
  },
}

// ---------------------------------------------------------------- Table

const TABLE_WIDTH = 560

async function cell(
  draw: Draw,
  text: string,
  {
    header,
    numeric = false,
    end = false,
    fit = false,
  }: {
    header: boolean
    numeric?: boolean
    end?: boolean
    fit?: boolean
  },
) {
  const node = draw.frame({ name: 'Cell', justify: end ? 'MAX' : 'MIN' })
  draw.padding(node, { x: 'space.sm', y: 'space.sm' })
  node.appendChild(
    await draw.text(text, {
      name: 'Text',
      style: header
        ? 'typography.overline'
        : numeric
          ? 'typography.caption'
          : 'typography.body.sm',
      color: header ? 'color.fg.muted' : 'color.fg.default',
    }),
  )
  if (!fit) grow(node)
  return node
}

export const tableRow: ComponentDefinition = {
  name: 'Table row',
  description:
    'Row of a table (`Table.Row` with its cells). Code: `<Table.Root interactive>`.',
  async build(draw) {
    const set = await draw.variants(
      'Table row',
      { kind: ['header', 'row'], state: ['default', 'hover', 'current'] },
      async ({ kind, state }) => {
        const header = kind === 'header'
        const root = draw.component({ name: 'Table row' })
        root.primaryAxisSizingMode = 'FIXED'
        root.resize(TABLE_WIDTH, root.height)
        draw.border(root, 'color.border.default', { bottom: 'border-width.sm' })
        if (!header) {
          draw.radius(root, 'table.row-radius')
          draw.fill(
            root,
            state === 'hover'
              ? 'color.neutral.subtle'
              : state === 'current'
                ? 'color.neutral.subtle-hover'
                : undefined,
          )
        }
        const cells = header
          ? [
              await cell(draw, '#', { header, fit: true }),
              await cell(draw, 'Title', { header }),
              await cell(draw, 'Duration', { header, end: true, fit: true }),
            ]
          : [
              await cell(draw, '01', { header, numeric: true, fit: true }),
              await cell(draw, 'Night drive', { header }),
              await cell(draw, '3:42', {
                header,
                numeric: true,
                end: true,
                fit: true,
              }),
            ]
        cells.forEach((node, index) => {
          node.name = ['Index', 'Title', 'Duration'][index] ?? 'Cell'
          root.appendChild(node)
        })
        return root
      },
      {
        interactions: [
          {
            trigger: 'ON_HOVER',
            when: { kind: 'row', state: 'default' },
            set: { state: 'hover' },
          },
        ],
      },
    )
    return set
  },
}

export const table: ComponentDefinition = {
  name: 'Table',
  description:
    'Data table. Code: `<Table.Root>` with `Table.Header`, `Table.Body`, `Table.Row`, `Table.Cell`.',
  dependencies: ['Table row'],
  async build(draw, built) {
    const rows = dependency<ComponentSetNode>(built, 'Table row')
    const root = draw.component({
      name: 'Table',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    root.appendChild(instanceOf(rows, { kind: 'header' }))
    for (const state of ['default', 'current', 'default', 'default']) {
      root.appendChild(instanceOf(rows, { kind: 'row', state }))
    }
    return root
  },
}

// ---------------------------------------------------------------- Cards

export const mediaCard: ComponentDefinition = {
  name: 'Media card',
  description:
    'Cover, title and description, with an action over the cover. Code: `<MediaCard.Root interactive>`.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'Media card',
      { state: ['default', 'hover'] },
      async ({ state }) => {
        const hover = state === 'hover'
        const root = draw.component({
          name: 'Media card',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        draw.padding(root, { x: 'space.2xs', y: 'space.2xs' })
        draw.bind(root, 'itemSpacing', 'space.xs')
        draw.radius(root, 'media-card.radius')
        draw.fill(root, hover ? 'color.neutral.subtle' : undefined)

        const media = draw.frame({
          name: 'Media',
          justify: 'MAX',
          align: 'MAX',
        })
        media.primaryAxisSizingMode = 'FIXED'
        media.counterAxisSizingMode = 'FIXED'
        draw.size(media, 'carousel.card-width')
        draw.padding(media, { x: 'space.sm', y: 'space.sm' })
        draw.radius(media, 'surface.radius')
        draw.fill(media, 'color.surface.sunken')
        const action = figma.createFrame()
        draw.stack(action, { name: 'Action', justify: 'CENTER' })
        action.primaryAxisSizingMode = 'FIXED'
        action.counterAxisSizingMode = 'FIXED'
        draw.size(action, 'button.height.md')
        draw.radius(action, 'button.radius')
        draw.fill(action, 'color.action.solid')
        action.appendChild(
          iconInstance(draw, icon, {
            name: 'Icon',
            size: 'button.icon-size.md',
            color: 'color.action.on-solid',
          }),
        )
        // With a mouse, the action shows on hover only.
        action.opacity = hover ? 1 : 0
        media.appendChild(action)
        root.appendChild(media)

        const content = draw.frame({
          name: 'Content',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        content.appendChild(
          await draw.text('Night drive', {
            name: 'Title',
            style: 'typography.body.sm',
            color: 'color.fg.default',
          }),
        )
        content.appendChild(
          await draw.text('Nora Kim', {
            name: 'Description',
            style: 'typography.caption',
            color: 'color.fg.muted',
          }),
        )
        root.appendChild(content)
        return root
      },
      {
        interactions: [
          {
            trigger: 'ON_HOVER',
            when: { state: 'default' },
            set: { state: 'hover' },
          },
        ],
      },
    )
    property(set, {
      name: 'Title',
      type: 'TEXT',
      value: 'Night drive',
      layer: 'Title',
    })
    property(set, {
      name: 'Description',
      type: 'TEXT',
      value: 'Nora Kim',
      layer: 'Description',
    })
    return set
  },
}

export const carousel: ComponentDefinition = {
  name: 'Carousel',
  description: 'Carousel of slides. Code: `<Carousel.Root layout slideCount>`.',
  dependencies: ['Icon', 'Media card'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const cards = dependency<ComponentSetNode>(built, 'Media card')
    return draw.variants(
      'Carousel',
      { layout: ['slides', 'cards'] },
      async ({ layout }) => {
        const root = draw.component({
          name: 'Carousel',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        root.counterAxisSizingMode = 'FIXED'
        root.resize(560, root.height)
        draw.bind(root, 'itemSpacing', 'carousel.gap')

        const group = draw.frame({ name: 'Item group' })
        group.clipsContent = true
        if (layout === 'slides') {
          group.counterAxisSizingMode = 'FIXED'
          group.resize(560, 315)
          draw.radius(group, 'surface.radius')
          draw.fill(group, 'color.surface.sunken')
        } else {
          draw.bind(group, 'itemSpacing', 'carousel.gap')
          for (let index = 0; index < 4; index++)
            group.appendChild(instanceOf(cards))
        }
        root.appendChild(group)
        group.layoutSizingHorizontal = 'FILL'

        const control = draw.frame({
          name: 'Control',
          justify: 'SPACE_BETWEEN',
        })
        draw.bind(control, 'itemSpacing', 'carousel.gap')
        const arrow = (name: string) =>
          iconInstance(draw, icon, {
            name,
            size: 'size.icon.sm',
            color: 'color.fg.default',
          })
        control.appendChild(arrow('Previous'))
        const indicators = draw.frame({ name: 'Indicators' })
        draw.bind(indicators, 'itemSpacing', 'carousel.gap')
        for (let index = 0; index < 4; index++) {
          const dot = draw.frame({
            name: index === 0 ? 'Indicator (current)' : 'Indicator',
          })
          dot.primaryAxisSizingMode = 'FIXED'
          dot.counterAxisSizingMode = 'FIXED'
          draw.bind(dot, 'height', 'carousel.indicator-size')
          draw.bind(
            dot,
            'width',
            index === 0
              ? 'carousel.indicator-active-width'
              : 'carousel.indicator-size',
          )
          draw.radius(dot, 'radius.full')
          draw.fill(
            dot,
            index === 0 ? 'carousel.indicator-active' : 'carousel.indicator',
          )
          indicators.appendChild(dot)
        }
        control.appendChild(indicators)
        control.appendChild(arrow('Next'))
        root.appendChild(control)
        control.layoutSizingHorizontal = 'FILL'
        return root
      },
    )
  },
}

export const marquee: ComponentDefinition = {
  name: 'Marquee',
  description: 'Scrolling row of items. Code: `<Marquee.Root>`.',
  async build(draw) {
    const root = draw.component({ name: 'Marquee' })
    root.primaryAxisSizingMode = 'FIXED'
    root.resize(560, root.height)
    root.clipsContent = true
    draw.bind(root, 'itemSpacing', 'marquee.gap')
    for (const word of [
      'Ambient',
      'Jazz',
      'Electronic',
      'Soul',
      'Folk',
      'Techno',
    ]) {
      root.appendChild(
        await draw.text(word, {
          name: 'Item',
          style: 'typography.action.lg',
          color: 'color.fg.muted',
        }),
      )
    }
    return root
  },
}

// ---------------------------------------------------------------- Misc

/** A fixed, QR-looking pattern: 21 modules, three finder squares. */
function qrModules(): [number, number][] {
  const size = 21
  const modules: [number, number][] = []
  const finder = (x: number, y: number) =>
    x >= 0 &&
    x < 7 &&
    y >= 0 &&
    y < 7 &&
    (x === 0 ||
      x === 6 ||
      y === 0 ||
      y === 6 ||
      (x > 1 && x < 5 && y > 1 && y < 5))
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inFinder =
        (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8)
      const on = inFinder
        ? finder(x % (size - 7), y % (size - 7)) ||
          finder(x - (size - 7), y) ||
          finder(x, y - (size - 7))
        : (x * 7 + y * 13 + x * y) % 5 < 2
      if (on) modules.push([x, y])
    }
  }
  return modules
}

export const qrCode: ComponentDefinition = {
  name: 'QR code',
  description:
    'QR code frame (the pattern is a placeholder). Code: `<QrCode.Root value>`.',
  async build(draw) {
    const root = draw.component({ name: 'QR code', justify: 'CENTER' })
    root.primaryAxisSizingMode = 'FIXED'
    root.counterAxisSizingMode = 'FIXED'
    draw.size(root, 'qr-code.size')
    draw.padding(root, { x: 'qr-code.padding', y: 'qr-code.padding' })
    draw.radius(root, 'element.radius')
    draw.fill(root, 'qr-code.bg')
    const unit = 6
    const svg = qrModules()
      .map(
        ([x, y]) =>
          `<rect x="${x * unit}" y="${y * unit}" width="${unit}" height="${unit}"/>`,
      )
      .join('')
    const pattern = figma.createNodeFromSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${21 * unit}" height="${21 * unit}" viewBox="0 0 ${21 * unit} ${21 * unit}" fill="#000">${svg}</svg>`,
    )
    pattern.name = 'Pattern'
    pattern.fills = []
    for (const node of pattern.findAll(
      (n) => n.type === 'VECTOR' || n.type === 'RECTANGLE',
    )) {
      const shape = node as VectorNode
      draw.fill(shape, 'qr-code.fg')
      shape.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }
    }
    root.appendChild(pattern)
    pattern.layoutSizingHorizontal = 'FILL'
    pattern.layoutSizingVertical = 'FILL'
    return root
  },
}

export const timer: ComponentDefinition = {
  name: 'Timer',
  description: 'Countdown or stopwatch. Code: `<Timer.Root>`.',
  dependencies: ['Button'],
  async build(draw, built) {
    const buttons = dependency<ComponentSetNode>(built, 'Button')
    const root = draw.component({
      name: 'Timer',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    draw.bind(root, 'itemSpacing', 'space.md')
    const area = draw.frame({ name: 'Area', align: 'MAX' })
    draw.bind(area, 'itemSpacing', 'timer.gap')
    for (const [index, value] of ['05', '42', '10'].entries()) {
      if (index > 0) {
        area.appendChild(
          await draw.text(':', {
            name: 'Separator',
            style: 'typography.heading.xl',
            color: 'color.fg.muted',
          }),
        )
      }
      const part = draw.frame({ name: 'Item', justify: 'CENTER' })
      draw.bind(part, 'minWidth', 'timer.item-min-width')
      part.appendChild(
        await draw.text(value, {
          name: 'Value',
          style: 'typography.heading.xl',
          color: 'color.fg.default',
        }),
      )
      area.appendChild(part)
    }
    root.appendChild(area)
    const control = draw.frame({ name: 'Control' })
    draw.bind(control, 'itemSpacing', 'space.xs')
    for (const label of ['Pause', 'Reset']) {
      control.appendChild(
        instanceOf(
          buttons,
          { variant: 'outline', tone: 'neutral', size: 'sm' },
          { Label: label },
        ),
      )
    }
    root.appendChild(control)
    return root
  },
}

export const appShell: ComponentDefinition = {
  name: 'App shell',
  description:
    'Layout of an app: header, sidebar and main area. Code: `<Shell.Root>` with `Shell.Header`, `Shell.Sidebar`, `Shell.Main`.',
  dependencies: ['Nav', 'Page header'],
  async build(draw, built) {
    const navs = dependency<ComponentSetNode>(built, 'Nav')
    const headers = dependency<ComponentSetNode>(built, 'Page header')
    const root = draw.component({
      name: 'App shell',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    root.primaryAxisSizingMode = 'FIXED'
    root.counterAxisSizingMode = 'FIXED'
    root.resize(1280, 800)
    root.clipsContent = true
    draw.fill(root, 'color.bg.canvas')

    const header = draw.frame({ name: 'Header' })
    draw.padding(header, { x: 'space.lg', y: 'space.md' })
    draw.fill(header, 'color.surface.default')
    draw.border(header, 'color.border.default', { bottom: 'border-width.sm' })
    header.appendChild(
      await draw.text('App', {
        name: 'Title',
        style: 'typography.heading.sm',
        color: 'color.fg.default',
      }),
    )
    root.appendChild(header)
    header.layoutSizingHorizontal = 'FILL'

    const body = draw.frame({ name: 'Body', align: 'MIN' })
    const sidebar = draw.frame({
      name: 'Sidebar',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    sidebar.counterAxisSizingMode = 'FIXED'
    draw.bind(sidebar, 'width', 'shell.sidebar-width')
    draw.padding(sidebar, { x: 'space.md', y: 'space.md' })
    draw.border(sidebar, 'color.border.default', { right: 'border-width.sm' })
    sidebar.appendChild(instanceOf(navs, { layout: 'vertical' }))
    const main = draw.frame({
      name: 'Main',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    draw.padding(main, { x: 'space.2xl', y: 'space.2xl' })
    main.appendChild(instanceOf(headers, { layout: 'inline' }))
    body.appendChild(sidebar)
    body.appendChild(main)
    root.appendChild(body)
    body.layoutSizingHorizontal = 'FILL'
    body.layoutSizingVertical = 'FILL'
    sidebar.layoutSizingVertical = 'FILL'
    main.layoutSizingHorizontal = 'FILL'
    return root
  },
}
