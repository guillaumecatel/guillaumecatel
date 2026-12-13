/**
 * Overlays and feedback: Dialog, Drawer, Popover, Tooltip, Hover card, Toast,
 * Progress, Spinner and Separator.
 */
import type { Draw } from '../draw'
import { property } from '../draw'
import { iconInstance } from './icon'
import { FIELD_WIDTH, fieldLabel, grow, instanceOf, SIZES, wrap } from './parts'
import { type ComponentDefinition, dependency } from './types'

/** Title row of a surface: the title and its close trigger. */
async function surfaceHeader(draw: Draw, icon: ComponentNode, title: string) {
  const header = draw.frame({ name: 'Header', align: 'MIN' })
  draw.bind(header, 'itemSpacing', 'space.sm')
  header.appendChild(
    grow(
      await draw.text(title, {
        name: 'Title',
        style: 'typography.heading.sm',
        color: 'color.fg.default',
      }),
    ),
  )
  header.appendChild(
    iconInstance(draw, icon, {
      name: 'Close',
      size: 'size.icon.sm',
      color: 'color.fg.muted',
    }),
  )
  return header
}

async function surfaceDescription(draw: Draw, text: string) {
  return draw.text(text, {
    name: 'Description',
    style: 'typography.body.sm',
    color: 'color.fg.muted',
  })
}

/** Floating surface (`popover` recipe). */
async function floating(draw: Draw, node: ComponentNode | FrameNode) {
  draw.radius(node, 'popover.radius')
  draw.fill(node, 'color.surface.raised')
  draw.stroke(node, 'color.border.default', 'border-width.sm')
  await draw.shadow(node, 'popover.shadow')
}

function fill(node: SceneNode & { layoutSizingHorizontal: string }) {
  node.layoutSizingHorizontal = 'FILL'
}

// ---------------------------------------------------------------- Dialog

export const dialog: ComponentDefinition = {
  name: 'Dialog',
  description:
    'Dialog content. Code: `<Dialog.Root size>`; the backdrop is `color.backdrop` over the page.',
  dependencies: ['Icon', 'Button'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const buttons = dependency<ComponentSetNode>(built, 'Button')
    const set = await draw.variants(
      'Dialog',
      { size: SIZES },
      async ({ size }) => {
        const root = draw.component({
          name: 'Dialog',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        root.counterAxisSizingMode = 'FIXED'
        draw.bind(root, 'width', `dialog.width.${size}`)
        draw.padding(root, { x: 'dialog.padding', y: 'dialog.padding' })
        draw.bind(root, 'itemSpacing', 'dialog.gap')
        draw.radius(root, 'dialog.radius')
        draw.fill(root, 'color.surface.overlay')
        await draw.shadow(root, 'dialog.shadow')

        const header = await surfaceHeader(draw, icon, 'Delete the playlist?')
        root.appendChild(header)
        fill(header)
        const description = await surfaceDescription(
          draw,
          'The playlist and its 24 tracks are removed. This cannot be undone.',
        )
        root.appendChild(description)
        wrap(description)

        const footer = draw.frame({ name: 'Footer', justify: 'MAX' })
        draw.bind(footer, 'itemSpacing', 'space.sm')
        footer.appendChild(
          instanceOf(
            buttons,
            { variant: 'outline', tone: 'neutral', size: 'md' },
            { Label: 'Cancel' },
          ),
        )
        footer.appendChild(
          instanceOf(
            buttons,
            { variant: 'solid', tone: 'danger', size: 'md' },
            { Label: 'Delete' },
          ),
        )
        root.appendChild(footer)
        fill(footer)
        return root
      },
    )
    property(set, {
      name: 'Title',
      type: 'TEXT',
      value: 'Delete the playlist?',
      layer: 'Title',
    })
    property(set, {
      name: 'Description',
      type: 'TEXT',
      value:
        'The playlist and its 24 tracks are removed. This cannot be undone.',
      layer: 'Description',
    })
    property(set, {
      name: 'Footer',
      type: 'BOOLEAN',
      value: true,
      layer: 'Footer',
    })
    return set
  },
}

export const drawer: ComponentDefinition = {
  name: 'Drawer',
  description:
    'Drawer content: a bottom sheet or a side panel. Code: `<Drawer.Root>`.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    return draw.variants(
      'Drawer',
      { placement: ['bottom', 'right'] },
      async ({ placement }) => {
        const bottom = placement === 'bottom'
        const root = draw.component({
          name: 'Drawer',
          direction: 'VERTICAL',
          align: bottom ? 'CENTER' : 'MIN',
        })
        root.counterAxisSizingMode = 'FIXED'
        draw.bind(
          root,
          'width',
          bottom ? 'dialog.width.lg' : 'dialog.drawer-width',
        )
        if (!bottom) {
          root.primaryAxisSizingMode = 'FIXED'
          root.resize(root.width, 560)
        }
        draw.padding(root, { x: 'dialog.padding', y: 'dialog.padding' })
        if (bottom) draw.bind(root, 'paddingTop', 'space.sm')
        draw.bind(root, 'itemSpacing', 'dialog.gap')
        if (bottom) {
          draw.bind(root, 'topLeftRadius', 'dialog.radius')
          draw.bind(root, 'topRightRadius', 'dialog.radius')
        }
        draw.fill(root, 'color.surface.overlay')
        await draw.shadow(root, 'dialog.shadow')
        if (bottom) {
          const grabber = draw.frame({ name: 'Grabber' })
          grabber.primaryAxisSizingMode = 'FIXED'
          grabber.counterAxisSizingMode = 'FIXED'
          draw.bind(grabber, 'width', 'space.3xl')
          draw.bind(grabber, 'height', 'space.2xs')
          draw.radius(grabber, 'radius.full')
          draw.fill(grabber, 'color.border.strong')
          root.appendChild(grabber)
        }
        const header = await surfaceHeader(draw, icon, 'Queue')
        root.appendChild(header)
        fill(header)
        const description = await surfaceDescription(
          draw,
          'Up next: 12 tracks.',
        )
        root.appendChild(description)
        wrap(description)
        return root
      },
    )
  },
}

// ---------------------------------------------------------------- Popovers

export const popover: ComponentDefinition = {
  name: 'Popover',
  description:
    'Popover content. Code: `<Popover.Root>` with `Popover.Content`.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const root = draw.component({
      name: 'Popover',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    root.counterAxisSizingMode = 'FIXED'
    draw.bind(root, 'width', 'popover.max-width')
    draw.padding(root, { x: 'popover.padding', y: 'popover.padding' })
    draw.bind(root, 'itemSpacing', 'space.2xs')
    await floating(draw, root)
    const header = await surfaceHeader(draw, icon, 'Shortcuts')
    root.appendChild(header)
    fill(header)
    const description = await surfaceDescription(
      draw,
      'Press Space to play or pause, and the arrows to seek.',
    )
    root.appendChild(description)
    wrap(description)
    property(root, {
      name: 'Title',
      type: 'TEXT',
      value: 'Shortcuts',
      layer: 'Title',
    })
    property(root, {
      name: 'Description',
      type: 'TEXT',
      value: 'Press Space to play or pause, and the arrows to seek.',
      layer: 'Description',
    })
    return root
  },
}

export const hoverCard: ComponentDefinition = {
  name: 'Hover card',
  description:
    'Hover card content. Code: `<HoverCard.Root>`; its trigger is a Link.',
  dependencies: ['Avatar'],
  async build(draw, built) {
    const avatars = dependency<ComponentSetNode>(built, 'Avatar')
    const root = draw.component({ name: 'Hover card', align: 'MIN' })
    root.primaryAxisSizingMode = 'FIXED'
    draw.bind(root, 'width', 'popover.max-width')
    draw.padding(root, { x: 'popover.padding', y: 'popover.padding' })
    draw.bind(root, 'itemSpacing', 'space.sm')
    await floating(draw, root)
    root.appendChild(instanceOf(avatars, { size: 'lg' }, { Initials: 'NK' }))
    const texts = draw.frame({
      name: 'Texts',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    draw.bind(texts, 'itemSpacing', 'space.3xs')
    texts.appendChild(
      await draw.text('Nora Kim', {
        name: 'Title',
        style: 'typography.action.md',
        color: 'color.fg.default',
      }),
    )
    const body = await draw.text('Producer. 12 albums, 3 playlists.', {
      name: 'Text',
      style: 'typography.body.sm',
      color: 'color.fg.muted',
    })
    texts.appendChild(body)
    root.appendChild(texts)
    texts.layoutSizingHorizontal = 'FILL'
    wrap(body)
    return root
  },
}

export const tooltip: ComponentDefinition = {
  name: 'Tooltip',
  description:
    'Tooltip content. Code: `<Tooltip.Root>` with `Tooltip.Content`.',
  async build(draw) {
    const root = draw.component({ name: 'Tooltip' })
    draw.bind(root, 'maxWidth', 'tooltip.max-width')
    draw.padding(root, { x: 'tooltip.padding-x', y: 'tooltip.padding-y' })
    draw.radius(root, 'tooltip.radius')
    draw.fill(root, 'tooltip.bg')
    root.appendChild(
      await draw.text('Add to the queue', {
        name: 'Text',
        style: 'typography.action.sm',
        color: 'tooltip.fg',
      }),
    )
    property(root, {
      name: 'Text',
      type: 'TEXT',
      value: 'Add to the queue',
      layer: 'Text',
    })
    return root
  },
}

// ---------------------------------------------------------------- Toast

const TOAST_TYPES = {
  neutral: 'color.neutral.solid',
  success: 'color.success.solid',
  error: 'color.danger.solid',
  warning: 'color.warning.solid',
  info: 'color.info.solid',
  loading: 'color.accent.solid',
} as const

export const toast: ComponentDefinition = {
  name: 'Toast',
  description: 'Toast. Code: `toaster.create({ type, title, description })`.',
  dependencies: ['Icon', 'Button'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const buttons = dependency<ComponentSetNode>(built, 'Button')
    const set = await draw.variants(
      'Toast',
      { type: Object.keys(TOAST_TYPES) as (keyof typeof TOAST_TYPES)[] },
      async ({ type }) => {
        const root = draw.component({ name: 'Toast', align: 'MIN' })
        root.primaryAxisSizingMode = 'FIXED'
        draw.bind(root, 'width', 'toast.width')
        root.clipsContent = true
        draw.radius(root, 'toast.radius')
        draw.fill(root, 'color.surface.raised')
        draw.stroke(root, 'color.border.default', 'border-width.sm')
        await draw.shadow(root, 'toast.shadow')

        const accent = draw.frame({ name: 'Accent' })
        accent.primaryAxisSizingMode = 'FIXED'
        draw.bind(accent, 'width', 'toast.accent-width')
        draw.fill(accent, TOAST_TYPES[type as keyof typeof TOAST_TYPES])
        root.appendChild(accent)
        accent.layoutSizingVertical = 'FILL'

        const content = draw.frame({
          name: 'Content',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        draw.padding(content, { x: 'toast.padding', y: 'toast.padding' })
        draw.bind(content, 'itemSpacing', 'toast.gap')
        const header = draw.frame({ name: 'Header', align: 'MIN' })
        draw.bind(header, 'itemSpacing', 'space.sm')
        header.appendChild(
          grow(
            await draw.text('Playlist saved', {
              name: 'Title',
              style: 'typography.action.md',
              color: 'color.fg.default',
            }),
          ),
        )
        header.appendChild(
          iconInstance(draw, icon, {
            name: 'Close',
            size: 'size.icon.sm',
            color: 'color.fg.muted',
          }),
        )
        content.appendChild(header)
        fill(header)
        const description = await surfaceDescription(
          draw,
          'You can find it in your library.',
        )
        content.appendChild(description)
        wrap(description)
        const action = instanceOf(
          buttons,
          { variant: 'outline', tone: 'neutral', size: 'sm' },
          { Label: 'Open' },
        )
        action.name = 'Action'
        content.appendChild(action)
        root.appendChild(content)
        content.layoutSizingHorizontal = 'FILL'
        return root
      },
    )
    property(set, {
      name: 'Title',
      type: 'TEXT',
      value: 'Playlist saved',
      layer: 'Title',
    })
    property(set, {
      name: 'Description',
      type: 'TEXT',
      value: 'You can find it in your library.',
      layer: 'Description',
    })
    property(set, {
      name: 'Action',
      type: 'BOOLEAN',
      value: true,
      layer: 'Action',
    })
    return set
  },
}

// ---------------------------------------------------------------- Feedback

const PROGRESS_TONES = {
  accent: 'color.accent.solid',
  success: 'color.success.solid',
  danger: 'color.danger.solid',
  neutral: 'color.neutral.solid',
} as const

export const progress: ComponentDefinition = {
  name: 'Progress',
  description: 'Linear progress. Code: `<Progress.Root size tone value>`.',
  async build(draw) {
    const set = await draw.variants(
      'Progress',
      {
        size: SIZES,
        tone: Object.keys(PROGRESS_TONES) as (keyof typeof PROGRESS_TONES)[],
      },
      async ({ size, tone }) => {
        const root = draw.component({
          name: 'Progress',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        root.counterAxisSizingMode = 'FIXED'
        root.resize(FIELD_WIDTH, root.height)
        draw.bind(root, 'itemSpacing', 'space.2xs')
        const header = draw.frame({ name: 'Header', justify: 'SPACE_BETWEEN' })
        header.appendChild(await fieldLabel(draw, 'Upload'))
        header.appendChild(
          await draw.text('60%', {
            name: 'Value',
            style: 'typography.caption',
            color: 'color.fg.muted',
          }),
        )
        root.appendChild(header)
        fill(header)

        const track = draw.frame({ name: 'Track' })
        track.counterAxisSizingMode = 'FIXED'
        track.clipsContent = true
        draw.bind(track, 'height', `progress.track-size.${size}`)
        draw.radius(track, 'progress.radius')
        draw.fill(
          track,
          tone === 'accent' ? 'color.accent.track' : 'color.control.track',
        )
        const range = draw.frame({ name: 'Range' })
        draw.radius(range, 'radius.full')
        draw.fill(range, PROGRESS_TONES[tone as keyof typeof PROGRESS_TONES])
        const rest = draw.frame({ name: 'Rest' })
        track.appendChild(range)
        track.appendChild(rest)
        root.appendChild(track)
        fill(track)
        // A value of 60%: the range is 60% of the default width.
        range.layoutSizingHorizontal = 'FIXED'
        range.resize(FIELD_WIDTH * 0.6, range.height)
        range.layoutSizingVertical = 'FILL'
        rest.layoutSizingHorizontal = 'FILL'
        return root
      },
    )
    property(set, {
      name: 'Header',
      type: 'BOOLEAN',
      value: true,
      layer: 'Header',
    })
    return set
  },
}

const SPINNER_ARC = 'M4.93 4.93A10 10 0 0 0 19.07 19.07'

export const spinner: ComponentDefinition = {
  name: 'Spinner',
  description: 'Spinner. Code: `<Spinner size tone>`.',
  async build(draw) {
    const tones = {
      accent: 'color.accent.fg',
      muted: 'color.fg.muted',
      current: 'color.fg.default',
    } as const
    return draw.variants(
      'Spinner',
      { size: SIZES, tone: Object.keys(tones) as (keyof typeof tones)[] },
      async ({ size, tone }) => {
        const root = figma.createNodeFromSvg(
          `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="${SPINNER_ARC}" stroke="#000" stroke-width="2"/></svg>`,
        )
        const component = figma.createComponent()
        component.name = 'Spinner'
        component.fills = []
        component.resize(root.width, root.height)
        for (const node of [...root.children]) component.appendChild(node)
        root.remove()
        for (const node of component.findAll((n) => n.type === 'VECTOR')) {
          const vector = node as VectorNode
          vector.strokes = [draw.paint(tones[tone as keyof typeof tones])]
          draw.bind(vector, 'strokeWeight', `spinner.thickness.${size}`)
          vector.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }
        }
        draw.size(component, `spinner.size.${size}`)
        return component
      },
    )
  },
}

export const separator: ComponentDefinition = {
  name: 'Separator',
  description: 'Separator. Code: `<Separator orientation>`.',
  async build(draw) {
    return draw.variants(
      'Separator',
      { orientation: ['horizontal', 'vertical'] },
      async ({ orientation }) => {
        const root = draw.component({ name: 'Separator' })
        root.primaryAxisSizingMode = 'FIXED'
        root.counterAxisSizingMode = 'FIXED'
        draw.fill(root, 'separator.color')
        if (orientation === 'horizontal') {
          root.resize(FIELD_WIDTH, root.height)
          draw.bind(root, 'height', 'separator.thickness')
        } else {
          root.resize(root.width, 40)
          draw.bind(root, 'width', 'separator.thickness')
        }
        return root
      },
    )
  },
}
