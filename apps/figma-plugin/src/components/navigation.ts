/**
 * Navigation: Tabs, Link, Pagination, Steps, Accordion, Menu, Navigation
 * menu, Nav, Table of contents, Tree view and Page header.
 */
import type { Draw } from '../draw'
import { property } from '../draw'
import { iconInstance } from './icon'
import { ACTION_STYLES, grow, instanceOf, SIZES, wrap } from './parts'
import { type ComponentDefinition, dependency } from './types'

const hoverRule = {
  trigger: 'ON_HOVER' as const,
  when: { state: 'default' },
  set: { state: 'hover' },
}

// ---------------------------------------------------------------- Tabs

export const tab: ComponentDefinition = {
  name: 'Tab',
  description: 'Tab trigger (`Tabs.Trigger`).',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'Tab',
      {
        selected: ['false', 'true'],
        size: SIZES,
        state: ['default', 'hover', 'focus', 'disabled'],
      },
      async ({ selected, size, state }) => {
        const on = selected === 'true'
        const fg =
          state === 'disabled'
            ? 'color.fg.disabled'
            : on || state === 'hover'
              ? 'color.fg.default'
              : 'color.fg.muted'
        const root = draw.component({ name: 'Tab', justify: 'CENTER' })
        root.counterAxisSizingMode = 'FIXED'
        draw.bind(root, 'height', `tabs.height.${size}`)
        draw.padding(root, { x: `tabs.padding-x.${size}` })
        draw.bind(root, 'itemSpacing', 'space.2xs')
        draw.bind(root, 'topLeftRadius', 'tabs.radius')
        draw.bind(root, 'topRightRadius', 'tabs.radius')
        if (on) {
          draw.border(root, 'tabs.indicator', {
            bottom: 'tabs.indicator-thickness',
          })
        }
        if (state === 'focus') draw.focusRing(root)
        const leading = iconInstance(draw, icon, {
          name: 'Icon',
          size: 'size.icon.sm',
          color: fg,
        })
        leading.visible = false
        root.appendChild(leading)
        root.appendChild(
          await draw.text('Tab', {
            name: 'Label',
            style: ACTION_STYLES[size],
            color: fg,
          }),
        )
        return root
      },
      {
        interactions: [
          { ...hoverRule, when: { selected: 'false', state: 'default' } },
          {
            trigger: 'ON_CLICK',
            when: { selected: 'false', state: 'hover' },
            set: { selected: 'true', state: 'default' },
          },
        ],
      },
    )
    property(set, { name: 'Label', type: 'TEXT', value: 'Tab', layer: 'Label' })
    property(set, {
      name: 'Icon',
      type: 'BOOLEAN',
      value: false,
      layer: 'Icon',
    })
    return set
  },
}

export const tabs: ComponentDefinition = {
  name: 'Tabs',
  description:
    'Tabs. Code: `<Tabs.Root size>` with `Tabs.List`, `Tabs.Trigger` and `Tabs.Content`.',
  dependencies: ['Tab'],
  async build(draw, built) {
    const triggers = dependency<ComponentSetNode>(built, 'Tab')
    return draw.variants('Tabs', { size: SIZES }, async ({ size }) => {
      const root = draw.component({
        name: 'Tabs',
        direction: 'VERTICAL',
        align: 'MIN',
      })
      root.counterAxisSizingMode = 'FIXED'
      root.resize(480, root.height)
      draw.bind(root, 'itemSpacing', 'space.md')
      const list = draw.frame({ name: 'List' })
      draw.border(list, 'color.border.default', { bottom: 'border-width.sm' })
      for (const [index, label] of [
        'Overview',
        'Activity',
        'Settings',
      ].entries()) {
        list.appendChild(
          instanceOf(
            triggers,
            { selected: index === 0 ? 'true' : 'false', size },
            { Label: label },
          ),
        )
      }
      root.appendChild(list)
      list.layoutSizingHorizontal = 'FILL'
      const content = await draw.text('Content of the selected tab.', {
        name: 'Content',
        style: 'typography.body.md',
        color: 'color.fg.default',
      })
      root.appendChild(content)
      wrap(content)
      return root
    })
  },
}

// ---------------------------------------------------------------- Link

export const link: ComponentDefinition = {
  name: 'Link',
  description: 'Text link. Code: `<Link tone underline>`.',
  async build(draw) {
    const set = await draw.variants(
      'Link',
      {
        tone: ['default', 'muted', 'accent'],
        underline: ['always', 'hover', 'none'],
        state: ['default', 'hover', 'focus'],
      },
      async ({ tone, underline, state }) => {
        const hover = state === 'hover'
        const color =
          tone === 'accent'
            ? 'color.accent.fg'
            : tone === 'muted' && !hover
              ? 'color.fg.muted'
              : 'color.fg.default'
        const root = draw.component({ name: 'Link' })
        draw.radius(root, 'element.radius-sm')
        if (state === 'focus') draw.focusRing(root)
        const text = await draw.text('Link', {
          name: 'Label',
          style: 'typography.body.md',
          color,
        })
        text.textDecoration =
          underline === 'always' || (underline === 'hover' && hover)
            ? 'UNDERLINE'
            : 'NONE'
        root.appendChild(text)
        return root
      },
      { interactions: [hoverRule] },
    )
    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Link',
      layer: 'Label',
    })
    return set
  },
}

// ---------------------------------------------------------------- Pagination

export const paginationItem: ComponentDefinition = {
  name: 'Pagination item',
  description:
    'Page of a pagination (`Pagination.Item`, or a previous/next trigger).',
  async build(draw) {
    const set = await draw.variants(
      'Pagination item',
      {
        selected: ['false', 'true'],
        size: SIZES,
        state: ['default', 'hover', 'disabled'],
      },
      async ({ selected, size, state }) => {
        const on = selected === 'true'
        const root = draw.component({
          name: 'Pagination item',
          justify: 'CENTER',
        })
        root.primaryAxisSizingMode = 'FIXED'
        root.counterAxisSizingMode = 'FIXED'
        draw.size(root, `pagination.size.${size}`)
        draw.radius(root, 'pagination.radius')
        draw.fill(
          root,
          on
            ? state === 'hover'
              ? 'color.action.solid-hover'
              : 'color.action.solid'
            : state === 'hover'
              ? 'color.neutral.subtle'
              : undefined,
        )
        if (state === 'disabled') draw.disabled(root)
        root.appendChild(
          await draw.text('1', {
            name: 'Label',
            style: ACTION_STYLES[size],
            color: on ? 'color.action.on-solid' : 'color.fg.default',
          }),
        )
        return root
      },
      {
        interactions: [
          hoverRule,
          {
            trigger: 'ON_CLICK',
            when: { selected: 'false', state: 'hover' },
            set: { selected: 'true', state: 'default' },
          },
        ],
      },
    )
    property(set, { name: 'Label', type: 'TEXT', value: '1', layer: 'Label' })
    return set
  },
}

export const pagination: ComponentDefinition = {
  name: 'Pagination',
  description: 'Pagination. Code: `<Pagination.Root size count pageSize>`.',
  dependencies: ['Pagination item'],
  async build(draw, built) {
    const items = dependency<ComponentSetNode>(built, 'Pagination item')
    return draw.variants('Pagination', { size: SIZES }, async ({ size }) => {
      const root = draw.component({ name: 'Pagination' })
      draw.bind(root, 'itemSpacing', 'pagination.gap')
      const pages = ['‹', '1', '2', '3', '…', '10', '›']
      for (const label of pages) {
        root.appendChild(
          instanceOf(
            items,
            {
              selected: label === '2' ? 'true' : 'false',
              size,
              state: label === '…' ? 'disabled' : 'default',
            },
            { Label: label },
          ),
        )
      }
      return root
    })
  },
}

// ---------------------------------------------------------------- Steps

export const step: ComponentDefinition = {
  name: 'Step',
  description: 'Step of a stepper (`Steps.Trigger` with its indicator).',
  async build(draw) {
    const set = await draw.variants(
      'Step',
      { status: ['upcoming', 'current', 'complete'] },
      async ({ status }) => {
        const root = draw.component({ name: 'Step' })
        draw.bind(root, 'itemSpacing', 'steps.gap')
        draw.radius(root, 'control.radius')
        const indicator = draw.frame({ name: 'Indicator', justify: 'CENTER' })
        indicator.primaryAxisSizingMode = 'FIXED'
        indicator.counterAxisSizingMode = 'FIXED'
        draw.size(indicator, 'steps.indicator-size')
        draw.radius(indicator, 'radius.full')
        if (status === 'complete') {
          draw.fill(indicator, 'steps.indicator-bg-complete')
        } else {
          draw.fill(indicator, 'color.control.bg')
          draw.stroke(
            indicator,
            status === 'current'
              ? 'steps.indicator-bg-complete'
              : 'color.control.border',
            'border-width.md',
          )
        }
        indicator.appendChild(
          await draw.text('1', {
            name: 'Number',
            style: 'typography.label.sm',
            color:
              status === 'complete'
                ? 'color.action.on-solid'
                : status === 'current'
                  ? 'color.action.fg'
                  : 'color.fg.muted',
          }),
        )
        root.appendChild(indicator)
        root.appendChild(
          await draw.text('Step', {
            name: 'Label',
            style: 'typography.action.md',
            color:
              status === 'upcoming' ? 'color.fg.muted' : 'color.fg.default',
          }),
        )
        return root
      },
    )
    property(set, { name: 'Number', type: 'TEXT', value: '1', layer: 'Number' })
    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Step',
      layer: 'Label',
    })
    return set
  },
}

export const steps: ComponentDefinition = {
  name: 'Steps',
  description:
    'Stepper. Code: `<Steps.Root count>` with `Steps.List`, `Steps.Item`, `Steps.Separator`.',
  dependencies: ['Step'],
  async build(draw, built) {
    const stepSet = dependency<ComponentSetNode>(built, 'Step')
    const root = draw.component({ name: 'Steps' })
    root.primaryAxisSizingMode = 'FIXED'
    root.resize(560, root.height)
    draw.bind(root, 'itemSpacing', 'steps.gap')
    const statuses = ['complete', 'current', 'upcoming'] as const
    for (const [index, label] of ['Account', 'Profile', 'Review'].entries()) {
      const status = statuses[index] ?? 'upcoming'
      root.appendChild(
        instanceOf(
          stepSet,
          { status },
          { Number: String(index + 1), Label: label },
        ),
      )
      if (index < 2) {
        const separator = draw.frame({ name: 'Separator' })
        separator.counterAxisSizingMode = 'FIXED'
        draw.bind(separator, 'height', 'steps.separator-thickness')
        draw.radius(separator, 'radius.full')
        draw.fill(
          separator,
          status === 'complete'
            ? 'steps.separator-complete'
            : 'color.border.default',
        )
        root.appendChild(separator)
        separator.layoutSizingHorizontal = 'FILL'
      }
    }
    return root
  },
}

// ---------------------------------------------------------------- Accordion

export const accordionItem: ComponentDefinition = {
  name: 'Accordion item',
  description: 'Item of an accordion (`Accordion.Item`).',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'Accordion item',
      { open: ['false', 'true'], state: ['default', 'hover', 'disabled'] },
      async ({ open, state }) => {
        const root = draw.component({
          name: 'Accordion item',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        root.counterAxisSizingMode = 'FIXED'
        root.resize(480, root.height)
        draw.border(root, 'color.border.default', { bottom: 'border-width.sm' })

        const trigger = draw.frame({
          name: 'Trigger',
          justify: 'SPACE_BETWEEN',
        })
        draw.padding(trigger, {
          x: 'accordion.padding-x',
          y: 'accordion.padding-y',
        })
        draw.bind(trigger, 'itemSpacing', 'accordion.gap')
        trigger.appendChild(
          grow(
            await draw.text('Question', {
              name: 'Title',
              style: 'typography.action.lg',
              color:
                state === 'disabled'
                  ? 'color.fg.disabled'
                  : state === 'hover'
                    ? 'color.action.fg'
                    : 'color.fg.default',
            }),
          ),
        )
        const indicator = iconInstance(draw, icon, {
          name: 'Indicator',
          size: 'size.icon.sm',
          color: 'color.fg.muted',
        })
        if (open === 'true') indicator.rotation = 180
        trigger.appendChild(indicator)
        root.appendChild(trigger)
        trigger.layoutSizingHorizontal = 'FILL'

        if (open === 'true') {
          const content = draw.frame({
            name: 'Content',
            direction: 'VERTICAL',
            align: 'MIN',
          })
          draw.padding(content, { x: 'accordion.padding-x' })
          draw.bind(content, 'paddingBottom', 'accordion.padding-y')
          const text = await draw.text('The answer, in a few sentences.', {
            name: 'Text',
            style: 'typography.body.md',
            color: 'color.fg.muted',
          })
          content.appendChild(text)
          root.appendChild(content)
          content.layoutSizingHorizontal = 'FILL'
          wrap(text)
        }
        return root
      },
      {
        interactions: [
          hoverRule,
          {
            trigger: 'ON_CLICK',
            when: { open: 'false', state: 'hover' },
            set: { open: 'true', state: 'default' },
          },
          {
            trigger: 'ON_CLICK',
            when: { open: 'true', state: 'hover' },
            set: { open: 'false', state: 'default' },
          },
        ],
      },
    )
    property(set, {
      name: 'Title',
      type: 'TEXT',
      value: 'Question',
      layer: 'Title',
    })
    return set
  },
}

export const accordion: ComponentDefinition = {
  name: 'Accordion',
  description: 'Accordion. Code: `<Accordion.Root>` with `Accordion.Item`.',
  dependencies: ['Accordion item'],
  async build(draw, built) {
    const items = dependency<ComponentSetNode>(built, 'Accordion item')
    const root = draw.component({
      name: 'Accordion',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    for (const [index, title] of [
      'What is a design token?',
      'How do themes work?',
      'Can I add a brand?',
    ].entries()) {
      root.appendChild(
        instanceOf(
          items,
          { open: index === 0 ? 'true' : 'false' },
          { Title: title },
        ),
      )
    }
    return root
  },
}

// ---------------------------------------------------------------- Menus

export const menu: ComponentDefinition = {
  name: 'Menu',
  description:
    'Menu: its trigger and its content (the List component). Code: `<Menu.Root>` with `Menu.Trigger` and `Menu.Content`.',
  dependencies: ['Button', 'List'],
  async build(draw, built) {
    const buttons = dependency<ComponentSetNode>(built, 'Button')
    const listNode = dependency<ComponentNode>(built, 'List')
    const root = draw.component({
      name: 'Menu',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    draw.bind(root, 'itemSpacing', 'space.2xs')
    root.appendChild(
      instanceOf(
        buttons,
        { variant: 'outline', tone: 'neutral', size: 'md' },
        { Label: 'Options', 'Trailing icon': true },
      ),
    )
    root.appendChild(listNode.createInstance())
    return root
  },
}

export const navigationMenuTrigger: ComponentDefinition = {
  name: 'Navigation menu trigger',
  description:
    'Trigger or top-level link of a navigation menu (`NavigationMenu.Trigger`).',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'Navigation menu trigger',
      {
        state: ['default', 'hover', 'open', 'focus'],
        dropdown: ['true', 'false'],
      },
      async ({ state, dropdown }) => {
        const root = draw.component({ name: 'Navigation menu trigger' })
        root.counterAxisSizingMode = 'FIXED'
        draw.bind(root, 'height', 'navigation-menu.height')
        draw.padding(root, { x: 'navigation-menu.padding-x' })
        draw.bind(root, 'itemSpacing', 'space.2xs')
        draw.radius(root, 'navigation-menu.radius')
        draw.fill(
          root,
          state === 'hover' || state === 'open'
            ? 'color.neutral.subtle'
            : undefined,
        )
        if (state === 'focus') draw.focusRing(root)
        root.appendChild(
          await draw.text('Products', {
            name: 'Label',
            style: 'typography.action.md',
            color: 'color.fg.default',
          }),
        )
        if (dropdown === 'true') {
          const chevron = iconInstance(draw, icon, {
            name: 'Indicator',
            size: 'size.icon.sm',
            color: 'color.fg.muted',
          })
          if (state === 'open') chevron.rotation = 180
          root.appendChild(chevron)
        }
        return root
      },
      {
        interactions: [
          hoverRule,
          {
            trigger: 'ON_CLICK',
            when: { state: 'hover' },
            set: { state: 'open' },
          },
        ],
      },
    )
    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Products',
      layer: 'Label',
    })
    return set
  },
}

export const navigationMenu: ComponentDefinition = {
  name: 'Navigation menu',
  description:
    'Navigation menu: triggers and an open dropdown of links (List item). Code: `<NavigationMenu.Root>`.',
  dependencies: ['Navigation menu trigger', 'List item'],
  async build(draw, built) {
    const triggers = dependency<ComponentSetNode>(
      built,
      'Navigation menu trigger',
    )
    const items = dependency<ComponentSetNode>(built, 'List item')
    const root = draw.component({
      name: 'Navigation menu',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    draw.bind(root, 'itemSpacing', 'space.2xs')
    const list = draw.frame({ name: 'List' })
    draw.bind(list, 'itemSpacing', 'space.3xs')
    list.appendChild(
      instanceOf(triggers, { state: 'open' }, { Label: 'Products' }),
    )
    list.appendChild(
      instanceOf(triggers, { state: 'default' }, { Label: 'Solutions' }),
    )
    list.appendChild(
      instanceOf(
        triggers,
        { state: 'default', dropdown: 'false' },
        { Label: 'Pricing' },
      ),
    )
    root.appendChild(list)

    const content = draw.frame({
      name: 'Content',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    content.counterAxisSizingMode = 'FIXED'
    draw.bind(content, 'width', 'layout-width.xs')
    draw.padding(content, {
      x: 'popover.list-padding',
      y: 'popover.list-padding',
    })
    draw.bind(content, 'itemSpacing', 'space.3xs')
    draw.radius(content, 'popover.radius')
    draw.fill(content, 'color.surface.raised')
    draw.stroke(content, 'color.border.default', 'border-width.sm')
    await draw.shadow(content, 'popover.shadow')
    for (const text of ['Analytics', 'Automation', 'Reports']) {
      const item = instanceOf(
        items,
        { state: 'default' },
        { Text: text, Icon: true },
      )
      content.appendChild(item)
      item.layoutSizingHorizontal = 'FILL'
    }
    root.appendChild(content)
    return root
  },
}

export const navLink: ComponentDefinition = {
  name: 'Nav link',
  description:
    'Link of an app navigation (`Nav.Link`): sidebar row or tab bar column.',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'Nav link',
      {
        layout: ['vertical', 'tabs'],
        current: ['false', 'true'],
        state: ['default', 'hover', 'focus'],
      },
      async ({ layout, current, state }) => {
        const on = current === 'true'
        const fg =
          on || state === 'hover' ? 'color.fg.default' : 'color.fg.muted'
        const vertical = layout === 'vertical'
        const root = draw.component({
          name: 'Nav link',
          direction: vertical ? 'HORIZONTAL' : 'VERTICAL',
          align: 'CENTER',
        })
        if (vertical) {
          root.primaryAxisSizingMode = 'FIXED'
          root.resize(224, root.height)
          draw.padding(root, { x: 'space.sm', y: 'space.xs' })
          draw.bind(root, 'itemSpacing', 'space.sm')
          draw.radius(root, 'control.radius')
          draw.fill(
            root,
            on || state === 'hover' ? 'color.neutral.subtle' : undefined,
          )
        } else {
          root.counterAxisSizingMode = 'FIXED'
          root.resize(88, root.height)
          draw.padding(root, { y: 'space.xs' })
          draw.bind(root, 'itemSpacing', 'space.3xs')
        }
        if (state === 'focus') draw.focusRing(root)
        root.appendChild(
          iconInstance(draw, icon, {
            name: 'Icon',
            size: vertical ? 'size.icon.sm' : 'size.icon.md',
            color: fg,
          }),
        )
        root.appendChild(
          await draw.text('Home', {
            name: 'Label',
            style: vertical ? 'typography.action.md' : 'typography.action.sm',
            color: fg,
          }),
        )
        return root
      },
      { interactions: [{ ...hoverRule, when: { state: 'default' } }] },
    )
    property(set, {
      name: 'Label',
      type: 'TEXT',
      value: 'Home',
      layer: 'Label',
    })
    property(set, {
      name: 'Icon ↳',
      type: 'INSTANCE_SWAP',
      value: icon.id,
      layer: 'Icon',
    })
    return set
  },
}

export const nav: ComponentDefinition = {
  name: 'Nav',
  description:
    'App navigation. Code: `<Nav.Root layout>`: a sidebar or a tab bar.',
  dependencies: ['Nav link'],
  async build(draw, built) {
    const links = dependency<ComponentSetNode>(built, 'Nav link')
    return draw.variants(
      'Nav',
      { layout: ['vertical', 'tabs'] },
      async ({ layout }) => {
        const vertical = layout === 'vertical'
        const root = draw.component({
          name: 'Nav',
          direction: vertical ? 'VERTICAL' : 'HORIZONTAL',
          align: 'MIN',
        })
        draw.bind(root, 'itemSpacing', 'space.3xs')
        for (const [index, label] of [
          'Home',
          'Search',
          'Library',
          'Profile',
        ].entries()) {
          root.appendChild(
            instanceOf(
              links,
              { layout, current: index === 0 ? 'true' : 'false' },
              { Label: label },
            ),
          )
        }
        return root
      },
    )
  },
}

// ---------------------------------------------------------------- TOC

async function tocLink(
  draw: Draw,
  text: string,
  depth: 1 | 2,
  active: boolean,
) {
  const row = draw.frame({ name: active ? 'Link (active)' : 'Link' })
  draw.padding(row, { y: 'toc.padding-y' })
  draw.bind(row, 'paddingLeft', 'toc.indent')
  if (active) {
    draw.border(row, 'toc.indicator', { left: 'toc.indicator-thickness' })
  }
  const label = await draw.text(text, {
    name: 'Text',
    style: 'typography.body.sm',
    color: active ? 'color.action.fg' : 'color.fg.muted',
  })
  if (depth === 2) {
    const inner = draw.frame({ name: 'Depth 2' })
    draw.bind(inner, 'paddingLeft', 'toc.indent')
    inner.appendChild(label)
    row.appendChild(inner)
  } else {
    row.appendChild(label)
  }
  return row
}

export const toc: ComponentDefinition = {
  name: 'Table of contents',
  description:
    'Table of contents. Code: `<Toc.Root>` with `Toc.Title`, `Toc.List`, `Toc.Link`.',
  async build(draw) {
    const root = draw.component({
      name: 'Table of contents',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    draw.bind(root, 'itemSpacing', 'space.md')
    root.appendChild(
      await draw.text('On this page', {
        name: 'Title',
        style: 'typography.label.sm',
        color: 'color.fg.muted',
      }),
    )
    const list = draw.frame({
      name: 'List',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    draw.border(list, 'color.border.default', { left: 'border-width.sm' })
    const links: [string, 1 | 2, boolean][] = [
      ['Introduction', 1, false],
      ['Tokens', 1, true],
      ['Primitives', 2, false],
      ['Semantic', 2, false],
      ['Components', 1, false],
    ]
    for (const [text, depth, active] of links) {
      const row = await tocLink(draw, text, depth, active)
      list.appendChild(row)
      row.layoutSizingHorizontal = 'FILL'
    }
    root.appendChild(list)
    return root
  },
}

// ---------------------------------------------------------------- Tree view

export const treeItem: ComponentDefinition = {
  name: 'Tree view item',
  description:
    'Branch or leaf of a tree view (`TreeView.BranchControl`, `TreeView.Item`).',
  dependencies: ['Icon'],
  async build(draw, built) {
    const icon = dependency<ComponentNode>(built, 'Icon')
    const set = await draw.variants(
      'Tree view item',
      {
        kind: ['branch', 'leaf'],
        open: ['false', 'true'],
        state: ['default', 'hover', 'selected', 'disabled'],
      },
      async ({ kind, open, state }) => {
        const fg =
          state === 'selected'
            ? 'color.action.fg'
            : state === 'disabled'
              ? 'color.fg.disabled'
              : 'color.fg.default'
        const root = draw.component({ name: 'Tree view item' })
        root.primaryAxisSizingMode = 'FIXED'
        root.resize(240, root.height)
        draw.bind(root, 'minHeight', 'tree-view.height')
        draw.padding(root, { x: 'tree-view.padding-x' })
        draw.bind(root, 'itemSpacing', 'tree-view.gap')
        draw.radius(root, 'tree-view.radius')
        draw.fill(
          root,
          state === 'selected'
            ? 'color.action.subtle'
            : state === 'hover'
              ? 'color.neutral.subtle'
              : undefined,
        )
        const indicator = iconInstance(draw, icon, {
          name: 'Indicator',
          size: 'size.icon.sm',
          color: 'color.fg.muted',
        })
        if (open === 'true') indicator.rotation = -90
        // A leaf keeps the place of the indicator, to align with its branch.
        indicator.opacity = kind === 'branch' ? 1 : 0
        root.appendChild(indicator)
        root.appendChild(
          grow(
            await draw.text(kind === 'branch' ? 'Folder' : 'file.ts', {
              name: 'Text',
              style: 'typography.body.sm',
              color: fg,
            }),
          ),
        )
        return root
      },
      {
        interactions: [
          hoverRule,
          {
            trigger: 'ON_CLICK',
            when: { kind: 'branch', open: 'false', state: 'hover' },
            set: { open: 'true', state: 'default' },
          },
          {
            trigger: 'ON_CLICK',
            when: { kind: 'branch', open: 'true', state: 'hover' },
            set: { open: 'false', state: 'default' },
          },
        ],
      },
    )
    property(set, {
      name: 'Text',
      type: 'TEXT',
      value: 'Folder',
      layer: 'Text',
    })
    return set
  },
}

export const treeView: ComponentDefinition = {
  name: 'Tree view',
  description: 'Tree view. Code: `<TreeView.Root collection>`.',
  dependencies: ['Tree view item'],
  async build(draw, built) {
    const items = dependency<ComponentSetNode>(built, 'Tree view item')
    const root = draw.component({
      name: 'Tree view',
      direction: 'VERTICAL',
      align: 'MIN',
    })
    draw.bind(root, 'itemSpacing', 'space.3xs')
    const rows: [string, 'branch' | 'leaf', 1 | 2, string][] = [
      ['src', 'branch', 1, 'open'],
      ['components', 'branch', 2, 'closed'],
      ['index.ts', 'leaf', 2, 'selected'],
      ['package.json', 'leaf', 1, 'default'],
    ]
    for (const [text, kind, depth, status] of rows) {
      const item = instanceOf(
        items,
        {
          kind,
          open: status === 'open' ? 'true' : 'false',
          state: status === 'selected' ? 'selected' : 'default',
        },
        { Text: text },
      )
      if (depth === 2) {
        const indent = draw.frame({ name: 'Depth 2' })
        draw.bind(indent, 'paddingLeft', 'tree-view.indent')
        indent.appendChild(item)
        root.appendChild(indent)
      } else {
        root.appendChild(item)
      }
    }
    return root
  },
}

// ---------------------------------------------------------------- Page header

export const pageHeader: ComponentDefinition = {
  name: 'Page header',
  description:
    'Header of a page: visual, eyebrow, title, metadata and actions. Code: `<PageHeader.Root>`.',
  dependencies: ['Button'],
  async build(draw, built) {
    const buttons = dependency<ComponentSetNode>(built, 'Button')
    const set = await draw.variants(
      'Page header',
      { layout: ['inline', 'stacked'] },
      async ({ layout }) => {
        const inline = layout === 'inline'
        const root = draw.component({
          name: 'Page header',
          direction: inline ? 'HORIZONTAL' : 'VERTICAL',
          align: inline ? 'MAX' : 'MIN',
        })
        draw.bind(root, 'itemSpacing', inline ? 'space.2xl' : 'space.lg')
        const media = draw.frame({ name: 'Media' })
        media.primaryAxisSizingMode = 'FIXED'
        media.counterAxisSizingMode = 'FIXED'
        draw.size(media, 'space.7xl')
        draw.radius(media, 'surface.radius')
        draw.fill(media, 'color.bg.subtle')
        root.appendChild(media)

        const content = draw.frame({
          name: 'Content',
          direction: 'VERTICAL',
          align: 'MIN',
        })
        draw.bind(content, 'itemSpacing', 'space.md')
        content.appendChild(
          await draw.text('Album', {
            name: 'Eyebrow',
            style: 'typography.overline',
            color: 'color.fg.muted',
          }),
        )
        content.appendChild(
          await draw.text('Page title', {
            name: 'Title',
            style: 'typography.display-lg',
            color: 'color.fg.default',
          }),
        )
        content.appendChild(
          await draw.text('Metadata · 12 items', {
            name: 'Meta',
            style: 'typography.body.sm',
            color: 'color.fg.muted',
          }),
        )
        const actions = draw.frame({ name: 'Actions' })
        draw.bind(actions, 'itemSpacing', 'space.xs')
        actions.appendChild(
          instanceOf(
            buttons,
            { variant: 'solid', tone: 'action', size: 'md' },
            { Label: 'Play' },
          ),
        )
        actions.appendChild(
          instanceOf(
            buttons,
            { variant: 'outline', tone: 'neutral', size: 'md' },
            { Label: 'Share' },
          ),
        )
        content.appendChild(actions)
        root.appendChild(content)
        return root
      },
    )
    for (const [name, value] of [
      ['Eyebrow', 'Album'],
      ['Title', 'Page title'],
      ['Meta', 'Metadata · 12 items'],
    ] as const) {
      property(set, { name, type: 'TEXT', value, layer: name })
    }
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
