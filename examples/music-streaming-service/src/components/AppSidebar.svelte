<script lang="ts">
  import PanelLeftCloseIcon from '@lucide/svelte/icons/panel-left-close'
  import PanelLeftOpenIcon from '@lucide/svelte/icons/panel-left-open'
  import type { Snippet } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Icon from '@guillaumecatel/svelte/components/icon'
  import * as Swap from '@guillaumecatel/svelte/components/swap'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Shell from '@guillaumecatel/svelte/layout/shell'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import AppLocale from '#/components/AppLocale.svelte'
  import { setCookie } from '#/lib/cookies'
  import {
    isCollapsed,
    resized,
    SIDEBAR,
    SIDEBAR_COOKIE,
    type SidebarState,
    serializeSidebar,
    toggled,
  } from '#/lib/sidebar'
  import { sidebarCollapsed } from '#/lib/stores/sidebar'
  import { m } from '#/messages/messages'

  import Hint from './Hint.svelte'

  /**
   * The app's sidebar: the main menu and the library, under a button that
   * collapses it to icons or opens it back, in the band beside the page's
   * header. Its handle resizes it too; its width is kept for the session
   * (`#/lib/sidebar`), so every page renders with it.
   */

  interface Props {
    /** Its width, from its cookie. */
    initial: SidebarState
    children: Snippet
  }

  const { initial, children }: Props = $props()

  // svelte-ignore state_referenced_locally
  let sidebar = $state(initial)
  // svelte-ignore state_referenced_locally
  let size = $state(initial.size)

  const collapsed = $derived(isCollapsed({ ...sidebar, size }))

  /** Keeps a width, from the handle or the button. */
  const save = (next: SidebarState) => {
    sidebar = next
    void setCookie(SIDEBAR_COOKIE, serializeSidebar(next))
  }

  $effect(() => sidebarCollapsed.set(collapsed))

  $effect(() => {
    // The handle resized it.
    if (size !== sidebar.size) save(resized(sidebar, size))
  })

  const toggleLabel = $derived(
    collapsed
      ? m['examples.music-streaming-app.nav.expand_sidebar']()
      : m['examples.music-streaming-app.nav.collapse_sidebar'](),
  )

  const toggle = () => {
    const next = toggled({ ...sidebar, size })
    size = next.size
    save(next)
  }

  /** Height of `AppHeader` above its border, from the same tokens. */
  const BAND_HEIGHT =
    'calc(var(--ds-space-md) * 2 + var(--ds-control-height-md))'
</script>

<AppLocale>
  <Shell.Sidebar
    id="app-sidebar"
    aria-label={m['examples.music-streaming-app.nav.sidebar']()}
    resizable
    resizeLabel={m['examples.music-streaming-app.nav.resize_sidebar']()}
    bind:size
    minSize={SIDEBAR.min}
    maxSize={SIDEBAR.max}
    collapsedSize={SIDEBAR.collapsed}
  >
    <!--
      The full height: the button, then the menus; the library takes the
      room left and scrolls on its own (`LibraryNav`).
    -->
    <Stack.Root
      gap="none"
      style="block-size: 100%"
    >
      <!-- The button sits level with the header's first control (the logo). -->
      <Box.Root paddingX="md">
        <Stack.Root
          direction="row"
          align="center"
          justify={collapsed ? 'center' : 'end'}
          style={`block-size: ${BAND_HEIGHT}`}
        >
          <Hint
            label={toggleLabel}
            placement={collapsed ? 'right' : 'bottom'}
          >
            {#snippet children(props)}
              <Button.Root
                {...props({
                  'aria-label': toggleLabel,
                  'aria-expanded': !collapsed,
                  'aria-controls': 'app-sidebar',
                  onclick: toggle,
                })}
                variant="ghost"
                tone="neutral"
                iconOnly
              >
                <!-- Points the other way in right-to-left languages. -->
                <Icon.Root mirror>
                  <Swap.Root swap={collapsed}>
                    <Swap.Indicator type="on">
                      <PanelLeftOpenIcon />
                    </Swap.Indicator>
                    <Swap.Indicator type="off">
                      <PanelLeftCloseIcon />
                    </Swap.Indicator>
                  </Swap.Root>
                </Icon.Root>
              </Button.Root>
            {/snippet}
          </Hint>
        </Stack.Root>
      </Box.Root>

      <!-- Starts at the bottom of the header's border, like the page. -->
      <Box.Root
        padding="md"
        style="padding-top: var(--ds-border-width-sm); flex: 1; min-block-size: 0; display: flex; flex-direction: column"
      >
        {@render children()}
      </Box.Root>
    </Stack.Root>
  </Shell.Sidebar>
</AppLocale>
