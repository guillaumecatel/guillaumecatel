<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import SearchIcon from '@lucide/svelte/icons/search'
  import XIcon from '@lucide/svelte/icons/x'

  import * as Avatar from '@guillaumecatel/svelte/components/avatar'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Combobox from '@guillaumecatel/svelte/components/combobox'
  import * as Input from '@guillaumecatel/svelte/components/input'
  import * as Separator from '@guillaumecatel/svelte/components/separator'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Show from '@guillaumecatel/svelte/layout/show'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { playable } from '#/helpers'
  import { searchCatalog } from '#/lib/catalog/client'
  import type {
    CollectionSummary,
    CollectionTrack,
    MediaType,
    SearchResults,
  } from '#/lib/catalog/types'
  import { play } from '#/lib/stores/player'
  import { m } from '#/messages/messages'
  import { deLocalizeHref, localizeHref } from '#/messages/runtime'

  import Hint from './Hint.svelte'
  import Picture from './Picture.svelte'

  /** `all`: the last row, leading to the search page. */
  type ResultType = 'track' | MediaType | 'all'

  interface Result {
    /** `{type}/{id}`: unique across the groups. */
    value: string
    type: ResultType
    id: string
    title: string
    subtitle: string
    cover: string
    /** A track plays on selection: it has no page. */
    track?: CollectionTrack
  }

  /** Heading of each group of results (the last row has none). */
  const GROUP_LABELS: Record<Exclude<ResultType, 'all'>, () => string> = {
    track: () => m['examples.music-streaming-app.header.search_tracks'](),
    artist: () => m['examples.music-streaming-app.header.search_artists'](),
    album: () => m['examples.music-streaming-app.header.search_albums'](),
    playlist: () => m['examples.music-streaming-app.header.search_playlists'](),
    // The search finds none: the mixes are on the home page.
    radio: () => m['examples.music-streaming-app.home.mixes'](),
  }

  /** Waits for a pause in the typing before searching. */
  const DEBOUNCE = 250

  const fromTrack = (track: CollectionTrack): Result => ({
    value: `track/${track.id}`,
    type: 'track',
    id: track.id,
    title: track.title,
    subtitle: track.artist,
    cover: track.cover,
    track,
  })

  const fromSummary = (summary: CollectionSummary): Result => ({
    value: `${summary.type}/${summary.id}`,
    type: summary.type,
    id: summary.id,
    title: summary.title,
    // An artist has no description: what it is.
    subtitle:
      summary.type === 'artist'
        ? m['examples.music-streaming-app.pages.artist.title']()
        : summary.description,
    cover: summary.cover,
  })

  /** The last row: every result, on the search page. */
  const toAll = (query: string): Result => ({
    value: 'all',
    type: 'all',
    id: query,
    title: m['examples.music-streaming-app.header.search_all']({ query }),
    subtitle: '',
    cover: '',
  })

  /** Results per group: the search page shows them all. */
  const LIMIT = 3

  const toResults = (results: SearchResults): Result[] => [
    // Tracks without a preview cannot play.
    ...results.tracks
      .filter((track) => track.src)
      .slice(0, LIMIT)
      .map(fromTrack),
    ...[
      results.artists,
      results.albums,
      results.playlists,
      results.radios,
    ].flatMap((group) => group.slice(0, LIMIT).map(fromSummary)),
  ]

  // Runs during initialization: `useListCollection` holds the results.
  const { collection, set } = Combobox.useListCollection<Result>({
    initialItems: [],
    itemToValue: (result) => result.value,
    itemToString: (result) => result.title,
    groupBy: (result) => result.type,
    groupSort: ['track', 'artist', 'album', 'playlist', 'radio', 'all'],
  })

  let loading = $state(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  let controller: AbortController | undefined

  /** Searches the catalog for the text, once the typing pauses. */
  const search = (text: string) => {
    clearTimeout(timer)
    controller?.abort()
    const query = text.trim()
    if (!query) {
      set([])
      loading = false
      return
    }
    loading = true
    timer = setTimeout(async () => {
      const current = new AbortController()
      controller = current
      try {
        const results = toResults(await searchCatalog(query, current.signal))
        set(results.length ? [...results, toAll(query)] : [])
      } catch (error) {
        if (current.signal.aborted) return
        console.error(error)
        set([])
      } finally {
        if (controller === current) loading = false
      }
    }, DEBOUNCE)
  }

  /**
   * A track plays, an artist, an album or a playlist opens its page; the
   * last row, the search page.
   */
  const select = (result: Result) => {
    if (result.type === 'all')
      navigate(localizeHref(`/search?q=${encodeURIComponent(result.id)}`))
    else if (result.track) play(playable(result.track))
    else navigate(localizeHref(`/${result.type}/${result.id}`))
  }

  let inputValue = $state('')

  // On the search page, the field shows its query.
  $effect(() => {
    const url = new URL(location.href)
    if (deLocalizeHref(url.pathname) === '/search') {
      inputValue = url.searchParams.get('q') ?? ''
    }
  })
  let highlightedValue = $state<string | null>(null)
  let field = $state<HTMLInputElement | null>(null)

  /** Empties the field and its results, the focus kept in it. */
  const clear = () => {
    inputValue = ''
    search('')
    field?.focus()
  }

  /** Enter without a highlighted result searches for the text. */
  const onkeydown = (event: KeyboardEvent) => {
    const query = inputValue.trim()
    if (event.key !== 'Enter' || highlightedValue || !query) return
    event.preventDefault()
    navigate(localizeHref(`/search?q=${encodeURIComponent(query)}`))
  }

  /** Under the field, as wide as it (one object, not one per render). */
  const positioning = { sameWidth: true } as const
</script>

<Show.Root above="lg">
  <Box.Root as="search">
    <Combobox.Root
      variant="subtle"
      collection={collection()}
      selectionBehavior="clear"
      {positioning}
      bind:inputValue
      bind:highlightedValue
      onInputValueChange={(details) => search(details.inputValue)}
      onValueChange={(details) => {
        const [result] = details.items as Result[]
        if (result) select(result)
      }}
    >
      <Combobox.Control>
        <Input.Addon>
          <SearchIcon />
        </Input.Addon>
        <Combobox.Input
          bind:ref={field}
          data-action="search"
          type="search"
          name="q"
          aria-label={m['examples.music-streaming-app.header.search']()}
          placeholder={m[
            'examples.music-streaming-app.header.search_placeholder'
          ]()}
          enterkeyhint="search"
          {onkeydown}
        />
        <!-- Ark's clear trigger clears a selection: this one, the text typed. -->
        {#if inputValue}
          <Input.Addon>
            <Hint
              label={m['examples.music-streaming-app.header.search_clear']()}
            >
              {#snippet children(props)}
                <Button.Root
                  {...props({
                    'aria-label':
                      m['examples.music-streaming-app.header.search_clear'](),
                    onclick: clear,
                  })}
                  variant="ghost"
                  tone="neutral"
                  size="sm"
                  iconOnly
                >
                  <XIcon />
                </Button.Root>
              {/snippet}
            </Hint>
          </Input.Addon>
        {/if}
      </Combobox.Control>
      <Portal.Root>
        <Combobox.Positioner>
          <Combobox.Content>
            <Combobox.Empty>
              {#if loading}
                {m['examples.music-streaming-app.header.search_loading']()}
              {:else}
                {m['examples.music-streaming-app.header.search_empty']({
                  query: inputValue.trim(),
                })}
              {/if}
            </Combobox.Empty>
            {#each collection().group() as [type, results] (type)}
              <Combobox.ItemGroup>
                {#if type === 'all'}
                  <Separator.Root />
                {:else}
                  <Combobox.ItemGroupLabel>
                    {GROUP_LABELS[type as Exclude<ResultType, 'all'>]()}
                  </Combobox.ItemGroupLabel>
                {/if}
                {#each results as result (result.value)}
                  <Combobox.Item item={result}>
                    {#if result.type === 'all'}
                      <!-- The size of a cover, so the texts line up. -->
                      <Avatar.Root size="lg">
                        <Avatar.Fallback><SearchIcon /></Avatar.Fallback>
                      </Avatar.Root>
                      <Combobox.ItemText>{result.title}</Combobox.ItemText>
                    {:else}
                      <!-- The covers of the library: square and bordered, an artist round. -->
                      <Picture
                        src={result.cover}
                        alt=""
                        size="md"
                        ratio="square"
                        shape={result.type === 'artist' ? 'circle' : 'rounded'}
                        bordered
                      />
                      <Stack.Root gap="none">
                        <Combobox.ItemText>{result.title}</Combobox.ItemText>
                        <Text.Root
                          variant="caption"
                          tone="muted"
                        >
                          {result.subtitle}
                        </Text.Root>
                      </Stack.Root>
                    {/if}
                  </Combobox.Item>
                {/each}
              </Combobox.ItemGroup>
            {/each}
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal.Root>
    </Combobox.Root>
  </Box.Root>
</Show.Root>
