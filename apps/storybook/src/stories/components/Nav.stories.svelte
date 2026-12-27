<script
  lang="ts"
  module
>
  import HouseIcon from '@lucide/svelte/icons/house'
  import LibraryIcon from '@lucide/svelte/icons/library'
  import SearchIcon from '@lucide/svelte/icons/search'
  import SettingsIcon from '@lucide/svelte/icons/settings'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { Component } from 'svelte'

  import * as Nav from '@guillaumecatel/svelte/components/nav'

  import { m } from '../../translations/messages.js'

  const LINKS: { id: string; label: () => string; icon: Component }[] = [
    { id: 'home', label: m.nav_home, icon: HouseIcon },
    { id: 'search', label: m.nav_search, icon: SearchIcon },
    { id: 'library', label: m.nav_library, icon: LibraryIcon },
    { id: 'settings', label: m.nav_settings, icon: SettingsIcon },
  ]

  const { Story } = defineMeta({
    title: 'Components/Nav',
    component: Nav.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Navigation between the pages of an app: `Root` (a named `<nav>`), `List`, `Item` and `Link` (an icon and a label; `current` marks the page with `aria-current`). `layout="vertical"` lists one link per line, for a sidebar; `layout="tabs"` lays the links out in equal columns, icon above label, for a bottom tab bar. Give the same `layout` to the list and its links. The parts need no context, so they also work in an Astro page.',
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template()}
  <div class="max-w-7xl">
    <Nav.Root label={m.nav_label()}>
      <Nav.List>
        {#each LINKS as link, index (link.id)}
          <Nav.Item>
            <Nav.Link
              href="#{link.id}"
              current={index === 0}
            >
              <link.icon />
              {link.label()}
            </Nav.Link>
          </Nav.Item>
        {/each}
      </Nav.List>
    </Nav.Root>
  </div>
{/snippet}

<Story
  name="Vertical"
  play={async ({ canvas, userEvent }) => {
    const nav = canvas.getByRole('navigation', { name: m.nav_label() })
    await expect(nav).toBeVisible()
    await expect(
      canvas.getByRole('link', { name: m.nav_home() }),
    ).toHaveAttribute('aria-current', 'page')
    await expect(
      canvas.getByRole('link', { name: m.nav_search() }),
    ).not.toHaveAttribute('aria-current')
    // Links are reached with the keyboard.
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: m.nav_home() })).toHaveFocus()
  }}
/>

<Story
  name="Tabs"
  play={async ({ canvas }) => {
    await expect(canvas.getAllByRole('link')).toHaveLength(LINKS.length)
    await expect(
      canvas.getByRole('link', { name: m.nav_library() }),
    ).toHaveAttribute('aria-current', 'page')
  }}
>
  {#snippet template()}
    <Nav.Root label={m.nav_label()}>
      <Nav.List layout="tabs">
        {#each LINKS as link (link.id)}
          <Nav.Item>
            <Nav.Link
              href="#{link.id}"
              layout="tabs"
              current={link.id === 'library'}
            >
              <link.icon />
              {link.label()}
            </Nav.Link>
          </Nav.Item>
        {/each}
      </Nav.List>
    </Nav.Root>
  {/snippet}
</Story>
