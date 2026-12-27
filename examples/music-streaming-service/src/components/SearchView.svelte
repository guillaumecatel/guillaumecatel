<script
  lang="ts"
  module
>
  /** A tab of the results: every kind, or one. */
  export type SearchTab =
    'all' | 'tracks' | 'artists' | 'albums' | 'playlists' | 'radios'

  export const SEARCH_TABS: readonly SearchTab[] = [
    'all',
    'tracks',
    'artists',
    'albums',
    'playlists',
    'radios',
  ]
</script>

<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import SearchIcon from '@lucide/svelte/icons/search'
  import { tick } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Input from '@guillaumecatel/svelte/components/input'
  import * as Section from '@guillaumecatel/svelte/components/section'
  import * as Tabs from '@guillaumecatel/svelte/components/tabs'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'
  import * as Show from '@guillaumecatel/svelte/layout/show'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import AppLocale from '#/components/AppLocale.svelte'
  import type { CollectionSummary, SearchResults } from '#/lib/catalog/types'
  import { enterResults } from '#/lib/entrances'
  import { CARD_SIZES } from '#/lib/images'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import MediaCard from './MediaCard.svelte'
  import MediaShelf from './MediaShelf.svelte'
  import TrackList from './TrackList.svelte'

  /**
   * The search page: a field (below `lg`, where the header has none), then
   * the results in tabs, every kind first. The tab is in the URL
   * (`?type=`), so a search can be shared as it shows.
   */
  interface Props {
    query: string
    tab: SearchTab
    /** `null`: the catalog did not answer. */
    results: SearchResults | null
    /** The liked tracks, as the server rendered them (their cookie). */
    liked?: readonly string[]
  }

  const { query, tab: initialTab, results, liked = [] }: Props = $props()

  // svelte-ignore state_referenced_locally
  let tab = $state(initialTab)

  /** Tracks shown on the "all" tab, before "see all". */
  const TOP_TRACKS = 5

  const header = 'examples.music-streaming-app.header'

  const LABELS: Record<SearchTab, () => string> = {
    all: () => m['examples.music-streaming-app.search.all'](),
    tracks: () => m['examples.music-streaming-app.header.search_tracks'](),
    artists: () => m['examples.music-streaming-app.header.search_artists'](),
    albums: () => m['examples.music-streaming-app.header.search_albums'](),
    playlists: () =>
      m['examples.music-streaming-app.header.search_playlists'](),
    radios: () => m['examples.music-streaming-app.home.mixes'](),
  }

  // Tracks without a preview cannot play.
  const tracks = $derived(results?.tracks.filter((track) => track.src) ?? [])

  /** The tabs of cards, in their order. */
  const CARD_TABS = ['artists', 'albums', 'playlists', 'radios'] as const

  const cards: Record<
    Exclude<SearchTab, 'all' | 'tracks'>,
    () => CollectionSummary[]
  > = {
    artists: () => results?.artists ?? [],
    albums: () => results?.albums ?? [],
    playlists: () => results?.playlists ?? [],
    radios: () => results?.radios ?? [],
  }

  const count = (tab: SearchTab) =>
    tab === 'all' ? 1 : tab === 'tracks' ? tracks.length : cards[tab]().length

  /** The tabs with something to show. */
  const tabs = $derived(SEARCH_TABS.filter((tab) => count(tab) > 0))
  const empty = $derived(tabs.length === 1)

  /** The tab goes in the URL, in place: a click is no navigation. */
  const select = (value: SearchTab) => {
    tab = value
    void tick().then(enterResults)
    const url = new URL(location.href)
    if (value === 'all') url.searchParams.delete('type')
    else url.searchParams.set('type', value)
    history.replaceState(history.state, '', url)
  }

  // The field starts from the query the server rendered, then is the member's.
  // svelte-ignore state_referenced_locally
  let text = $state(query)

  /** Without JavaScript, the form loads the page (`Box` types no form attributes). */
  const form = { action: localizeHref('/search'), method: 'get' }

  /** Through the client router; the form works without it too. */
  const submit = (event: SubmitEvent) => {
    event.preventDefault()
    const q = text.trim()
    if (q) void navigate(localizeHref(`/search?q=${encodeURIComponent(q)}`))
  }
</script>

{#snippet message(text: string)}
  <Text.Root tone="muted">{text}</Text.Root>
{/snippet}

<AppLocale>
  <Stack.Root gap="xl">
    <Show.Root below="lg">
      <Box.Root as="search">
        <Box.Root
          as="form"
          {...form}
          onsubmit={submit}
        >
          <Input.Group size="lg">
            <Input.Addon><SearchIcon /></Input.Addon>
            <Input.Control
              bind:value={text}
              type="search"
              name="q"
              aria-label={m['examples.music-streaming-app.header.search']()}
              placeholder={m[
                'examples.music-streaming-app.header.search_placeholder'
              ]()}
              enterkeyhint="search"
            />
          </Input.Group>
        </Box.Root>
      </Box.Root>
    </Show.Root>

    {#if !query}
      {@render message(m['examples.music-streaming-app.search.prompt']())}
    {:else if !results}
      {@render message(m['examples.music-streaming-app.search.error']())}
    {:else if empty}
      {@render message(
        m['examples.music-streaming-app.header.search_empty']({ query }),
      )}
    {:else}
      <Tabs.Root
        value={tab}
        onValueChange={(details) => select(details.value as SearchTab)}
      >
        <Tabs.List
          aria-label={m['examples.music-streaming-app.pages.search.title']()}
        >
          {#each tabs as value (value)}
            <Tabs.Trigger {value}>{LABELS[value]()}</Tabs.Trigger>
          {/each}
          <Tabs.Indicator />
        </Tabs.List>

        <Tabs.Content value="all">
          <Box.Root paddingY="lg">
            <Stack.Root gap="2xl">
              {#if tracks.length > 0}
                <Section.Root>
                  <Section.Header>
                    <Section.Title as="div">
                      <Heading.Root size="lg">{LABELS.tracks()}</Heading.Root>
                    </Section.Title>
                    {#if tracks.length > TOP_TRACKS}
                      <Section.Actions>
                        <Button.Root
                          variant="ghost"
                          tone="neutral"
                          size="sm"
                          onclick={() => select('tracks')}
                        >
                          {m['examples.music-streaming-app.search.see_all']()}
                        </Button.Root>
                      </Section.Actions>
                    {/if}
                  </Section.Header>
                  <Section.Content>
                    <TrackList
                      tracks={tracks.slice(0, TOP_TRACKS)}
                      showAlbum
                      {liked}
                    />
                  </Section.Content>
                </Section.Root>
              {/if}
              {#each CARD_TABS as kind (kind)}
                {#if cards[kind]().length > 0}
                  <MediaShelf
                    title={LABELS[kind]()}
                    items={cards[kind]()}
                  />
                {/if}
              {/each}
            </Stack.Root>
          </Box.Root>
        </Tabs.Content>

        <Tabs.Content value="tracks">
          <Box.Root paddingY="lg">
            <TrackList
              {tracks}
              showAlbum
              {liked}
            />
          </Box.Root>
        </Tabs.Content>

        {#each CARD_TABS as kind (kind)}
          <Tabs.Content value={kind}>
            <Box.Root paddingY="lg">
              <Grid.Root
                minItemWidth="6xl"
                gap="lg"
              >
                {#each cards[kind]() as item (item.id)}
                  <MediaCard
                    {...item}
                    sizes={CARD_SIZES.grid}
                  />
                {/each}
              </Grid.Root>
            </Box.Root>
          </Tabs.Content>
        {/each}
      </Tabs.Root>
    {/if}
  </Stack.Root>
</AppLocale>
