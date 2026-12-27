<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'

  import * as Accordion from '@guillaumecatel/svelte/components/accordion'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Shell from '@guillaumecatel/svelte/layout/shell'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import AppLocale from '#/components/AppLocale.svelte'
  import type { LibraryItem } from '#/lib/catalog/types'
  import { setCookie } from '#/lib/cookies'
  import { sourceOf } from '#/lib/player/collection'
  import {
    FOLDED_COOKIE,
    LIBRARY_SECTIONS,
    type LibrarySection,
    serializeFolded,
  } from '#/lib/sidebar'
  import { initLibrary, library } from '#/lib/stores/library'
  import { initLiked, liked as likedStore } from '#/lib/stores/liked'
  import { sidebarCollapsed } from '#/lib/stores/sidebar'
  import { m } from '#/messages/messages'

  import LibraryNavItem from './LibraryNavItem.svelte'

  /**
   * The library of the member, in the sidebar, under the main menu: its
   * playlists (the liked tracks first), albums and artists, each group
   * folded or unfolded by its button (an accordion) and kept so for the session. A row is
   * a cover, a title and what it is; the page open is highlighted. In a
   * sidebar narrowed to icons, only the covers remain.
   *
   * The server renders it from the cookie; once hydrated, it hands it over
   * to the store and follows it, so a save shows at once.
   */
  interface Props {
    /** The library, as the server rendered it. */
    initial: LibraryItem[]
    /** The liked tracks, as the server rendered them. */
    liked: readonly string[]
    /** Path of the page, without the locale. */
    path: string
    /** The groups folded, from their cookie. */
    folded: LibrarySection[]
    /** The sidebar narrowed to icons, as the server rendered it. */
    collapsed: boolean
  }

  const {
    initial,
    liked,
    path,
    folded: initialFolded,
    collapsed: initialCollapsed,
  }: Props = $props()

  /**
   * Narrowed to icons, every group shows its covers, one after the other:
   * their buttons hidden, a folded group could not be unfolded.
   */
  const collapsed = $derived($sidebarCollapsed ?? initialCollapsed)

  $effect(() => initLibrary(initial))
  $effect(() => initLiked(liked))
  const items = $derived($library ?? initial)
  const likedCount = $derived(($likedStore ?? liked).length)

  const LIKED_HREF = '/library/liked'

  const describe = (item: LibraryItem) => {
    if (item.type === 'artist')
      return m['examples.music-streaming-app.library.artist']()
    if (item.type === 'album')
      return m['examples.music-streaming-app.library.album']({
        artist: item.description,
      })
    return m['examples.music-streaming-app.library.playlist']({
      count: item.trackCount ?? 0,
    })
  }

  const headingId = $props.id()

  const LABELS: Record<LibrarySection, () => string> = {
    playlist: () =>
      m['examples.music-streaming-app.library.filter_playlists'](),
    album: () => m['examples.music-streaming-app.library.filter_albums'](),
    artist: () => m['examples.music-streaming-app.library.filter_artists'](),
  }

  /** Each group and its items, even none: the three always show. */
  const sections = $derived(
    LIBRARY_SECTIONS.map((type) => ({
      type,
      items: items.filter((item) => item.type === type),
    })),
  )

  /** What an empty group says (the playlists hold the liked tracks). */
  const EMPTY: Record<Exclude<LibrarySection, 'playlist'>, () => string> = {
    album: () => m['examples.music-streaming-app.library.empty_albums'](),
    artist: () => m['examples.music-streaming-app.library.empty_artists'](),
  }

  // svelte-ignore state_referenced_locally
  let folded = $state(initialFolded)

  /** The groups open: every one the member did not fold. */
  const open = $derived(
    LIBRARY_SECTIONS.filter((type) => !folded.includes(type)),
  )

  /**
   * The group under the pointer or the focus: an open group shows its
   * button's chevron only then; a folded one always does.
   */
  let revealed = $state<LibrarySection | null>(null)

  const reveal = (type: LibrarySection, shown: boolean) => {
    if (shown) revealed = type
    else if (revealed === type) revealed = null
  }

  const unfold = (value: string[]) => {
    folded = LIBRARY_SECTIONS.filter((type) => !value.includes(type))
    // For the session, like the sidebar's width.
    void setCookie(FOLDED_COOKIE, serializeFolded(folded))
  }

  /** The groups' scrolling box, and whether it hides rows above, below. */
  let scroller = $state<HTMLElement | null>(null)
  let hiddenAbove = $state(false)
  let hiddenBelow = $state(false)

  const measure = () => {
    if (!scroller) return
    const { scrollTop, scrollHeight, clientHeight } = scroller
    hiddenAbove = scrollTop > 0
    hiddenBelow = scrollTop + clientHeight < scrollHeight - 1
  }

  // Its size or its rows change: a group folded, an item saved, the window.
  $effect(() => {
    if (!scroller) return
    const observer = new ResizeObserver(measure)
    observer.observe(scroller)
    for (const child of scroller.children) observer.observe(child)
    return () => observer.disconnect()
  })

  /**
   * A thin scrollbar; none narrowed to icons, where a scrollbar that takes
   * room (Windows, Linux) would push the covers off center. It still
   * scrolls, with the wheel, the trackpad or a finger.
   */
  const scrollbar = $derived(collapsed ? 'none' : 'thin')

  /** No landmark (Ark's `region`): a page has sections of the same names. */
  const GROUP = { role: 'group' } as const

  /** Room around the rows for their focus rings, which the box would cut. */
  const RING_ROOM =
    'margin: calc(var(--ds-space-xs) * -1); padding: var(--ds-space-xs)'

  /** Fades the edges with rows hidden beyond them. */
  const EDGE = 'var(--ds-space-2xl)'
  const fade = $derived(
    hiddenAbove || hiddenBelow
      ? `mask-image: linear-gradient(to bottom, ${hiddenAbove ? 'transparent' : 'black'}, black ${EDGE}, black calc(100% - ${EDGE}), ${hiddenBelow ? 'transparent' : 'black'})`
      : '',
  )
</script>

<AppLocale>
  <!-- The room the menu leaves: the heading stays, the groups scroll. -->
  <Stack.Root
    as="section"
    gap="sm"
    aria-labelledby={headingId}
    style="flex: 1; min-block-size: 0"
  >
    <Shell.Label>
      <Heading.Root
        id={headingId}
        level={2}
        size="xs"
      >
        {m['examples.music-streaming-app.library.title']()}
      </Heading.Root>
    </Shell.Label>
    <Box.Root
      bind:ref={scroller}
      style={`flex: 1; min-block-size: 0; overflow-y: auto; scrollbar-width: ${scrollbar}; ${RING_ROOM}; ${fade}`}
      onscroll={measure}
    >
      <!-- Several groups open at once, each one level with the heading. -->
      <Accordion.Root
        multiple
        value={collapsed ? [...LIBRARY_SECTIONS] : open}
        onValueChange={(details) => unfold(details.value)}
      >
        {#each sections as section (section.type)}
          <!-- No line between the groups: their headings part them. -->
          <Accordion.Item
            value={section.type}
            style="border-block-end-width: 0"
            onpointerenter={() => reveal(section.type, true)}
            onpointerleave={() => reveal(section.type, false)}
            onfocusin={() => reveal(section.type, true)}
            onfocusout={() => reveal(section.type, false)}
          >
            <!-- Narrowed to icons, the covers stay, without their groups' buttons. -->
            <Shell.Expanded>
              <Accordion.ItemTrigger>
                <Text.Root
                  as="span"
                  variant="action-md"
                >
                  {LABELS[section.type]()}
                </Text.Root>
                {#if !open.includes(section.type) || revealed === section.type}
                  <Accordion.ItemIndicator>
                    <ChevronDownIcon />
                  </Accordion.ItemIndicator>
                {/if}
              </Accordion.ItemTrigger>
            </Shell.Expanded>
            <Accordion.ItemContent {...GROUP}>
              {#if section.type !== 'playlist' && section.items.length === 0}
                <Shell.Expanded>
                  <Text.Root
                    variant="body-sm"
                    tone="muted"
                  >
                    {EMPTY[section.type]()}
                  </Text.Root>
                </Shell.Expanded>
              {/if}
              <Stack.Root
                as="ul"
                gap="2xs"
              >
                {#if section.type === 'playlist'}
                  <LibraryNavItem
                    href={LIKED_HREF}
                    title={m['examples.music-streaming-app.liked.title']()}
                    description={m[
                      'examples.music-streaming-app.library.playlist'
                    ]({ count: likedCount })}
                    cover="/images/liked.svg"
                    current={path === LIKED_HREF}
                    source="liked"
                    {collapsed}
                  />
                {/if}
                {#each section.items as item (item.id)}
                  <LibraryNavItem
                    href={`/${item.type}/${item.id}`}
                    title={item.title}
                    description={describe(item)}
                    cover={item.cover}
                    current={path === `/${item.type}/${item.id}`}
                    source={sourceOf(item.type, item.id)}
                    collection={item}
                    {collapsed}
                  />
                {/each}
              </Stack.Root>
            </Accordion.ItemContent>
          </Accordion.Item>
        {/each}
      </Accordion.Root>
    </Box.Root>
  </Stack.Root>
</AppLocale>
