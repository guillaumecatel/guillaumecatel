/**
 * Form compositions: Field, Fieldset, Editable, File upload and Date picker.
 */
import { property } from '../draw'
import { iconInstance } from './icon'
import {
  BODY_STYLES,
  FIELD_WIDTH,
  fieldLabel,
  fieldStack,
  grow,
  instanceOf,
  SIZES,
  variantOf,
  wrap,
} from './parts'
import { type ComponentDefinition, dependency } from './types'

export const field: ComponentDefinition = {
  name: 'Field',
  description:
    'Label, control and messages. Code: `<Field.Root size invalid disabled>` with `Field.Label`, `Field.Input`, `Field.HelperText` and `Field.ErrorText`.',
  dependencies: ['Input'],
  async build(draw, built) {
    const inputs = dependency<ComponentSetNode>(built, 'Input')
    const set = await draw.variants(
      'Field',
      { size: SIZES, state: ['default', 'invalid', 'disabled'] },
      async ({ size, state }) => {
        const root = fieldStack(draw, 'Field')
        root.counterAxisSizingMode = 'FIXED'
        root.resize(FIELD_WIDTH, root.height)

        const label = draw.frame({ name: 'Label row' })
        label.appendChild(await fieldLabel(draw, 'Email', state === 'disabled'))
        const required = await draw.text('*', {
          name: 'Required',
          style: 'typography.action.md',
          color: 'color.danger.fg',
        })
        draw.bind(label, 'itemSpacing', 'space.3xs')
        label.appendChild(required)
        required.visible = false
        root.appendChild(label)

        const control = instanceOf(inputs, {
          size,
          content: 'placeholder',
          state,
        })
        control.name = 'Control'
        root.appendChild(control)
        control.layoutSizingHorizontal = 'FILL'

        const invalid = state === 'invalid'
        const message = await draw.text(
          invalid ? 'Enter a valid email address.' : 'We never share it.',
          {
            name: 'Message',
            style: 'typography.body.sm',
            color: invalid ? 'color.danger.fg' : 'color.fg.muted',
          },
        )
        root.appendChild(message)
        wrap(message)
        return root
      },
    )
    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Email',
      layer: 'Label',
    })
    property(set, {
      name: 'Required',
      type: 'BOOLEAN',
      value: false,
      layer: 'Required',
    })
    property(set, {
      name: 'Message',
      type: 'TEXT',
      value: 'We never share it.',
      layer: 'Message',
    })
    property(set, {
      name: 'Show message',
      type: 'BOOLEAN',
      value: true,
      layer: 'Message',
    })
    property(set, {
      name: 'Control ↳',
      type: 'INSTANCE_SWAP',
      value: variantOf(inputs).id,
      layer: 'Control',
    })
    return set
  },
}

export const fieldset: ComponentDefinition = {
  name: 'Fieldset',
  description:
    'Group of fields with a legend. Code: `<Fieldset.Root>` with `Fieldset.Legend` and `Fieldset.HelperText`.',
  dependencies: ['Field'],
  async build(draw, built) {
    const fields = dependency<ComponentSetNode>(built, 'Field')
    const root = draw.component({
      name: 'Fieldset',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    root.counterAxisSizingMode = 'FIXED'
    root.resize(FIELD_WIDTH, root.height)
    draw.bind(root, 'itemSpacing', 'field.fieldset-gap')
    const legend = await draw.text('Contact', {
      name: 'Legend',
      style: 'typography.heading.xs',
      color: 'color.fg.default',
    })
    root.appendChild(legend)
    for (const label of ['Email', 'Phone']) {
      const item = instanceOf(
        fields,
        {},
        { Label: label, 'Show message': false },
      )
      root.appendChild(item)
      item.layoutSizingHorizontal = 'FILL'
    }
    property(root, {
      name: 'Legend',
      type: 'TEXT',
      value: 'Contact',
      layer: 'Legend',
    })
    return root
  },
}

export const editable: ComponentDefinition = {
  name: 'Editable',
  description:
    'Text edited in place. Code: `<Editable.Root size>`: a preview, then an input with its actions.',
  dependencies: ['Input', 'Button'],
  async build(draw, built) {
    const inputs = dependency<ComponentSetNode>(built, 'Input')
    const buttons = dependency<ComponentSetNode>(built, 'Button')
    return draw.variants(
      'Editable',
      { size: SIZES, mode: ['preview', 'hover', 'edit'] },
      async ({ size, mode }) => {
        const root = draw.component({ name: 'Editable' })
        root.primaryAxisSizingMode = 'FIXED'
        root.resize(FIELD_WIDTH + 120, root.height)
        draw.bind(root, 'itemSpacing', 'space.2xs')
        if (mode === 'edit') {
          const control = instanceOf(inputs, {
            size,
            content: 'value',
            state: 'focus',
          })
          root.appendChild(control)
          control.layoutSizingHorizontal = 'FILL'
          root.appendChild(
            instanceOf(
              buttons,
              { variant: 'solid', tone: 'action', size: 'sm' },
              { Label: 'Save' },
            ),
          )
          root.appendChild(
            instanceOf(
              buttons,
              { variant: 'ghost', tone: 'neutral', size: 'sm' },
              { Label: 'Cancel' },
            ),
          )
          return root
        }
        const preview = draw.frame({ name: 'Preview' })
        preview.counterAxisSizingMode = 'FIXED'
        draw.bind(preview, 'height', `input.height.${size}`)
        draw.padding(preview, { x: `input.padding-x.${size}` })
        draw.radius(preview, 'input.radius')
        draw.fill(
          preview,
          mode === 'hover' ? 'color.neutral.subtle' : undefined,
        )
        preview.appendChild(
          grow(
            await draw.text('Click to edit', {
              name: 'Text',
              style: BODY_STYLES[size],
              color: 'color.fg.default',
            }),
          ),
        )
        root.appendChild(preview)
        preview.layoutSizingHorizontal = 'FILL'
        return root
      },
      {
        interactions: [
          {
            trigger: 'ON_HOVER',
            when: { mode: 'preview' },
            set: { mode: 'hover' },
          },
          {
            trigger: 'ON_CLICK',
            when: { mode: 'hover' },
            set: { mode: 'edit' },
          },
        ],
      },
    )
  },
}

export const fileUpload: ComponentDefinition = {
  name: 'File upload',
  description:
    'Dropzone of a file upload. Code: `<FileUpload.Root>` with `FileUpload.Dropzone`; files are File upload item.',
  dependencies: ['Icon', 'Button'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const buttons = dependency<ComponentSetNode>(built, 'Button')
    const set = await draw.variants(
      'File upload',
      { state: ['default', 'hover', 'dragging', 'invalid', 'disabled'] },
      async ({ state }) => {
        const active = state === 'hover' || state === 'dragging'
        const root = draw.component({
          name: 'File upload',
          direction: 'VERTICAL',
          justify: 'CENTER',
        })
        root.counterAxisSizingMode = 'FIXED'
        root.resize(FIELD_WIDTH + 80, root.height)
        draw.padding(root, {
          x: 'file-upload.dropzone-padding',
          y: 'file-upload.dropzone-padding',
        })
        draw.bind(root, 'itemSpacing', 'space.xs')
        draw.radius(root, 'file-upload.dropzone-radius')
        draw.fill(
          root,
          state === 'dragging'
            ? 'file-upload.dropzone-bg-active'
            : 'color.surface.default',
        )
        draw.stroke(
          root,
          state === 'invalid'
            ? 'color.danger.solid'
            : active
              ? 'file-upload.dropzone-border-active'
              : 'file-upload.dropzone-border',
          'file-upload.border-width',
        )
        root.dashPattern = [6, 4]
        if (state === 'disabled') draw.disabled(root)
        const fg = state === 'dragging' ? 'color.accent.fg' : 'color.fg.muted'
        root.appendChild(
          iconInstance(draw, icon, {
            name: 'Icon',
            size: 'size.icon.lg',
            color: fg,
          }),
        )
        const text = await draw.text('Drop files here or', {
          name: 'Text',
          style: 'typography.body.sm',
          color: fg,
        })
        text.textAlignHorizontal = 'CENTER'
        root.appendChild(text)
        root.appendChild(
          instanceOf(
            buttons,
            { variant: 'outline', tone: 'neutral', size: 'sm' },
            { Label: 'Browse' },
          ),
        )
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
      name: 'Text',
      type: 'TEXT',
      value: 'Drop files here or',
      layer: 'Text',
    })
    return set
  },
}

export const fileUploadItem: ComponentDefinition = {
  name: 'File upload item',
  description: 'Uploaded file (`FileUpload.Item`).',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const root = draw.component({ name: 'File upload item' })
    root.primaryAxisSizingMode = 'FIXED'
    root.resize(FIELD_WIDTH + 80, root.height)
    draw.padding(root, { x: 'space.sm', y: 'space.sm' })
    draw.bind(root, 'itemSpacing', 'space.sm')
    draw.radius(root, 'element.radius')
    draw.fill(root, 'color.surface.default')
    draw.stroke(root, 'color.border.default', 'border-width.sm')

    const preview = draw.frame({ name: 'Preview' })
    preview.primaryAxisSizingMode = 'FIXED'
    preview.counterAxisSizingMode = 'FIXED'
    draw.size(preview, 'file-upload.preview-size')
    draw.radius(preview, 'element.radius-sm')
    draw.fill(preview, 'color.bg.subtle')
    root.appendChild(preview)

    const texts = draw.frame({
      name: 'Texts',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    texts.appendChild(
      grow(
        await draw.text('cover.png', {
          name: 'Name',
          style: 'typography.action.md',
          color: 'color.fg.default',
        }),
      ),
    )
    texts.appendChild(
      await draw.text('1.2 MB', {
        name: 'Size',
        style: 'typography.caption',
        color: 'color.fg.muted',
      }),
    )
    root.appendChild(texts)
    texts.layoutSizingHorizontal = 'FILL'
    root.appendChild(
      iconInstance(draw, icon, {
        name: 'Delete',
        size: 'size.icon.sm',
        color: 'color.fg.muted',
      }),
    )
    property(root, {
      name: 'Name',
      type: 'TEXT',
      value: 'cover.png',
      layer: 'Name',
    })
    property(root, {
      name: 'Size',
      type: 'TEXT',
      value: '1.2 MB',
      layer: 'Size',
    })
    return root
  },
}

export const DATE_CELL_STATES = [
  'default',
  'hover',
  'today',
  'selected',
  'in-range',
  'outside',
  'disabled',
] as const

export const datePickerCell: ComponentDefinition = {
  name: 'Date picker cell',
  description: 'Day of the date picker table (`DatePicker.TableCellTrigger`).',
  async build(draw) {
    const set = await draw.variants(
      'Date picker cell',
      { state: DATE_CELL_STATES },
      async ({ state }) => {
        const root = draw.component({
          name: 'Date picker cell',
          justify: 'CENTER',
        })
        root.primaryAxisSizingMode = 'FIXED'
        root.counterAxisSizingMode = 'FIXED'
        draw.size(root, 'date-picker.cell-size')
        if (state !== 'in-range') draw.radius(root, 'date-picker.cell-radius')
        draw.fill(
          root,
          state === 'selected'
            ? 'date-picker.cell-bg-selected'
            : state === 'in-range'
              ? 'date-picker.cell-bg-range'
              : state === 'hover'
                ? 'color.neutral.subtle'
                : undefined,
        )
        if (state === 'selected') {
          draw.stroke(
            root,
            'date-picker.cell-border-selected',
            'control.border-width',
          )
        }
        const fg: Record<(typeof DATE_CELL_STATES)[number], string> = {
          default: 'color.fg.default',
          hover: 'color.fg.default',
          today: 'color.accent.fg',
          selected: 'date-picker.cell-fg-selected',
          'in-range': 'color.fg.default',
          outside: 'color.fg.subtle',
          disabled: 'color.fg.disabled',
        }
        root.appendChild(
          await draw.text('12', {
            name: 'Day',
            style: 'typography.caption',
            color: fg[state],
          }),
        )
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
            trigger: 'ON_CLICK',
            when: { state: 'hover' },
            set: { state: 'selected' },
          },
        ],
      },
    )
    property(set, { name: 'Day', type: 'TEXT', value: '12', layer: 'Day' })
    return set
  },
}

export const datePicker: ComponentDefinition = {
  name: 'Date picker',
  description:
    'Calendar of the date picker (`DatePicker.Content`, day view). The field is an Input with a calendar icon.',
  dependencies: ['Date picker cell', 'Button', 'Icon'],
  async build(draw, built) {
    const cells = dependency<ComponentSetNode>(built, 'Date picker cell')
    const buttons = dependency<ComponentSetNode>(built, 'Button')
    const root = draw.component({
      name: 'Date picker',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    draw.padding(root, { x: 'popover.padding', y: 'popover.padding' })
    draw.bind(root, 'itemSpacing', 'space.sm')
    draw.radius(root, 'popover.radius')
    draw.fill(root, 'color.surface.raised')
    draw.stroke(root, 'color.border.default', 'border-width.sm')
    await draw.shadow(root, 'popover.shadow')

    const header = draw.frame({
      name: 'View control',
      justify: 'SPACE_BETWEEN',
    })
    draw.bind(header, 'itemSpacing', 'space.sm')
    const arrow = (label: string) =>
      instanceOf(
        buttons,
        { variant: 'ghost', tone: 'neutral', size: 'sm' },
        { Label: label },
      )
    header.appendChild(arrow('‹'))
    header.appendChild(
      instanceOf(
        buttons,
        { variant: 'ghost', tone: 'neutral', size: 'sm' },
        { Label: 'March 2026' },
      ),
    )
    header.appendChild(arrow('›'))
    root.appendChild(header)
    header.layoutSizingHorizontal = 'FILL'

    const table = draw.frame({
      name: 'Table',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    draw.bind(table, 'itemSpacing', 'space.3xs')
    const headRow = draw.frame({ name: 'Header' })
    for (const day of ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']) {
      const cell = draw.frame({ name: day, justify: 'CENTER' })
      cell.primaryAxisSizingMode = 'FIXED'
      draw.bind(cell, 'width', 'date-picker.cell-size')
      draw.padding(cell, { y: 'space.2xs' })
      cell.appendChild(
        await draw.text(day, {
          name: 'Day',
          style: 'typography.label.sm',
          color: 'color.fg.muted',
        }),
      )
      headRow.appendChild(cell)
    }
    table.appendChild(headRow)

    // March 2026 starts on a Sunday: 6 days of February before it.
    const days = [
      ...[23, 24, 25, 26, 27, 28].map((d) => [String(d), 'outside']),
      ...Array.from({ length: 29 }, (_, i) => {
        const day = i + 1
        const state =
          day === 6
            ? 'today'
            : day === 10 || day === 14
              ? 'selected'
              : day > 10 && day < 14
                ? 'in-range'
                : 'default'
        return [String(day), state]
      }),
    ]
    for (let week = 0; week < 5; week++) {
      const row = draw.frame({ name: `Week ${week + 1}` })
      for (const [day, state] of days.slice(week * 7, week * 7 + 7)) {
        row.appendChild(
          instanceOf(cells, { state: state ?? 'default' }, { Day: day ?? '' }),
        )
      }
      table.appendChild(row)
    }
    root.appendChild(table)
    return root
  },
}
