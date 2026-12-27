<script
  lang="ts"
  module
>
  export type Section = 'home' | 'search' | 'library'
</script>

<script lang="ts">
  import HouseIcon from '@lucide/svelte/icons/house'
  import LibraryIcon from '@lucide/svelte/icons/library'
  import SearchIcon from '@lucide/svelte/icons/search'

  import * as Nav from '@guillaumecatel/svelte/components/nav'
  import * as Shell from '@guillaumecatel/svelte/layout/shell'

  import AppLocale from '#/components/AppLocale.svelte'
  import { sidebarCollapsed } from '#/lib/stores/sidebar'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import Hint from './Hint.svelte'

  interface Props {
    /** Section of the page, marked as the current one. */
    current?: Section
    /** A list in the sidebar, or tabs with their icons at the bottom. */
    layout?: 'list' | 'tabs'
    /** The sidebar narrowed to icons, as the server rendered it. */
    collapsed?: boolean
  }

  const { current, layout = 'list', collapsed = false }: Props = $props()

  /** Icons only: each link names itself on hover. */
  const iconsOnly = $derived(
    layout === 'list' && ($sidebarCollapsed ?? collapsed),
  )

  const SECTIONS = [
    {
      id: 'home',
      href: '/',
      icon: HouseIcon,
      label: () => m['examples.music-streaming-app.nav.home'](),
    },
    {
      id: 'search',
      href: '/search',
      icon: SearchIcon,
      label: () => m['examples.music-streaming-app.nav.search'](),
    },
    {
      id: 'library',
      href: '/library',
      icon: LibraryIcon,
      label: () => m['examples.music-streaming-app.nav.library'](),
    },
  ] as const

  const navLayout = $derived(layout === 'tabs' ? 'tabs' : 'vertical')
</script>

<AppLocale>
  <!-- An island in the sidebar, for the names of its icons; the tabs need none. -->
  <Nav.Root label={m['examples.music-streaming-app.nav.label']()}>
    <Nav.List layout={navLayout}>
      {#each SECTIONS as section (section.id)}
        <Nav.Item>
          <Hint
            label={section.label()}
            placement="end"
            disabled={!iconsOnly}
          >
            {#snippet children(props)}
              <Nav.Link
                {...props()}
                href={localizeHref(section.href)}
                layout={navLayout}
                current={current === section.id}
              >
                <section.icon aria-hidden="true" />
                {#if layout === 'list'}
                  <!-- Hidden, still read, in a sidebar narrowed to icons. -->
                  <Shell.Label>{section.label()}</Shell.Label>
                {:else}
                  {section.label()}
                {/if}
              </Nav.Link>
            {/snippet}
          </Hint>
        </Nav.Item>
      {/each}
    </Nav.List>
  </Nav.Root>
</AppLocale>
