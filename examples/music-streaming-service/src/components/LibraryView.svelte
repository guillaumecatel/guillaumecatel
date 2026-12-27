<script lang="ts">
  import ArrowDownUpIcon from '@lucide/svelte/icons/arrow-down-up'
  import CheckIcon from '@lucide/svelte/icons/check'
  import { tick } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Menu from '@guillaumecatel/svelte/components/menu'
  import * as SegmentGroup from '@guillaumecatel/svelte/components/segment-group'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import AppLocale from '#/components/AppLocale.svelte'
  import type { LibraryItem, MediaType } from '#/lib/catalog/types'
  import { enterResults } from '#/lib/entrances'
  import { CARD_SIZES } from '#/lib/images'
  import { initLibrary, library } from '#/lib/stores/library'
  import { initLiked } from '#/lib/stores/liked'
  import { m } from '#/messages/messages'
  import { getLocale, localizeHref } from '#/messages/runtime'

  import LikedCard from './LikedCard.svelte'
  import MediaCard from './MediaCard.svelte'

  /**
   * The library page: the liked tracks, then every album, playlist and
   * artist of the member, as cards, filtered by kind and sorted. It follows the store, so a change
   * (an undo in a toast) shows at once.
   */
  interface Props {
    /** The library, as the server rendered it. */
    initial: LibraryItem[]
    /** The liked tracks, as the server rendered them. */
    liked: readonly string[]
  }

  const { initial, liked }: Props = $props()

  $effect(() => initLibrary(initial))
  $effect(() => initLiked(liked))
  const items = $derived($library ?? initial)

  type Filter = 'all' | MediaType
  type Sort = 'recent' | 'alphabetical'

  const FILTERS: { value: Filter; label: () => string }[] = [
    {
      value: 'all',
      label: () => m['examples.music-streaming-app.library.filter_all'](),
    },
    {
      value: 'playlist',
      label: () => m['examples.music-streaming-app.library.filter_playlists'](),
    },
    {
      value: 'album',
      label: () => m['examples.music-streaming-app.library.filter_albums'](),
    },
    {
      value: 'artist',
      label: () => m['examples.music-streaming-app.library.filter_artists'](),
    },
  ]

  let filter = $state<Filter>('all')
  let sort = $state<Sort>('recent')

  /** The liked tracks go with the playlists. */
  const showLiked = $derived(filter === 'all' || filter === 'playlist')

  /** The kinds the library holds: a filter for each, beside "all". */
  const filters = $derived(
    FILTERS.filter(
      (option) =>
        option.value === 'all' ||
        items.some((item) => item.type === option.value),
    ),
  )

  // A kind gone (its last item removed): back to every kind.
  $effect(() => {
    if (!filters.some((option) => option.value === filter)) filter = 'all'
  })

  const collator = $derived(new Intl.Collator(getLocale()))

  const shown = $derived.by(() => {
    const kept =
      filter === 'all' ? items : items.filter((item) => item.type === filter)
    // The library is kept the most recent first.
    return sort === 'recent'
      ? kept
      : [...kept].sort((a, b) => collator.compare(a.title, b.title))
  })

  const SORTS: { value: Sort; label: () => string }[] = [
    {
      value: 'recent',
      label: () => m['examples.music-streaming-app.library.sort_recent'](),
    },
    {
      value: 'alphabetical',
      label: () =>
        m['examples.music-streaming-app.library.sort_alphabetical'](),
    },
  ]

  const sortLabel = () =>
    SORTS.find((option) => option.value === sort)?.label() ?? ''
</script>

<AppLocale>
  {#if items.length === 0}
    <Grid.Root
      minItemWidth="6xl"
      gap="lg"
    >
      <LikedCard initial={liked} />
    </Grid.Root>
    <Box.Root paddingY="2xl">
      <Stack.Root
        gap="md"
        align="start"
      >
        <Heading.Root
          level={2}
          size="md"
        >
          {m['examples.music-streaming-app.library.empty']()}
        </Heading.Root>
        <Text.Root tone="muted"
          >{m['examples.music-streaming-app.library.empty_hint']()}</Text.Root
        >
        <Button.Root href={localizeHref('/')}
          >{m['examples.music-streaming-app.library.explore']()}</Button.Root
        >
      </Stack.Root>
    </Box.Root>
  {:else}
    <Stack.Root gap="xl">
      <Inline.Root
        justify="between"
        gap="md"
      >
        <SegmentGroup.Root
          orientation="horizontal"
          value={filter}
          onValueChange={(details) => {
            filter = details.value as Filter
            void tick().then(enterResults)
          }}
          aria-label={m['examples.music-streaming-app.library.filter']()}
        >
          <SegmentGroup.Indicator />
          {#each filters as option (option.value)}
            <SegmentGroup.Item value={option.value}>
              <SegmentGroup.ItemText>{option.label()}</SegmentGroup.ItemText>
              <SegmentGroup.ItemControl />
              <SegmentGroup.ItemHiddenInput />
            </SegmentGroup.Item>
          {/each}
        </SegmentGroup.Root>

        <Menu.Root>
          <Menu.Trigger>
            {#snippet asChild(props)}
              <Button.Root
                {...props({
                  'aria-label': `${m['examples.music-streaming-app.library.sort']()} ${sortLabel()}`,
                })}
                variant="ghost"
                tone="neutral"
                size="sm"
              >
                <ArrowDownUpIcon />
                {sortLabel()}
              </Button.Root>
            {/snippet}
          </Menu.Trigger>
          <Portal.Root>
            <Menu.Positioner>
              <Menu.Content>
                <Menu.RadioItemGroup
                  value={sort}
                  onValueChange={(details) => {
                    sort = details.value as Sort
                    void tick().then(enterResults)
                  }}
                >
                  <Menu.ItemGroupLabel
                    >{m[
                      'examples.music-streaming-app.library.sort'
                    ]()}</Menu.ItemGroupLabel
                  >
                  {#each SORTS as option (option.value)}
                    <Menu.RadioItem value={option.value}>
                      <Menu.ItemIndicator aria-hidden="true">
                        <CheckIcon />
                      </Menu.ItemIndicator>
                      <Menu.ItemText>{option.label()}</Menu.ItemText>
                    </Menu.RadioItem>
                  {/each}
                </Menu.RadioItemGroup>
              </Menu.Content>
            </Menu.Positioner>
          </Portal.Root>
        </Menu.Root>
      </Inline.Root>

      <Grid.Root
        minItemWidth="6xl"
        gap="lg"
      >
        {#if showLiked}
          <LikedCard initial={liked} />
        {/if}
        {#each shown as item (`${item.type}-${item.id}`)}
          <MediaCard
            id={item.id}
            type={item.type}
            title={item.title}
            description={item.type === 'playlist'
              ? m['examples.music-streaming-app.library.playlist']({
                  count: item.trackCount ?? 0,
                })
              : item.description}
            cover={item.cover}
            sizes={CARD_SIZES.grid}
          />
        {/each}
      </Grid.Root>
    </Stack.Root>
  {/if}
</AppLocale>
