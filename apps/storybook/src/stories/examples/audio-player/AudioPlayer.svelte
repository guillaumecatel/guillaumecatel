<script lang="ts">
  import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left'
  import AudioLinesIcon from '@lucide/svelte/icons/audio-lines'
  import ClockIcon from '@lucide/svelte/icons/clock-3'
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis'
  import HeartIcon from '@lucide/svelte/icons/heart'
  import LinkIcon from '@lucide/svelte/icons/link'
  import ListMusicIcon from '@lucide/svelte/icons/list-music'
  import ListPlusIcon from '@lucide/svelte/icons/list-plus'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import RepeatIcon from '@lucide/svelte/icons/repeat'
  import Repeat1Icon from '@lucide/svelte/icons/repeat-1'
  import ShuffleIcon from '@lucide/svelte/icons/shuffle'
  import SkipBackIcon from '@lucide/svelte/icons/skip-back'
  import SkipForwardIcon from '@lucide/svelte/icons/skip-forward'
  import UserRoundIcon from '@lucide/svelte/icons/user-round'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'
  import XIcon from '@lucide/svelte/icons/x'
  import { SvelteSet } from 'svelte/reactivity'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Drawer from '@guillaumecatel/svelte/components/drawer'
  import * as Field from '@guillaumecatel/svelte/components/field'
  import * as Icon from '@guillaumecatel/svelte/components/icon'
  import * as Menu from '@guillaumecatel/svelte/components/menu'
  import * as Slider from '@guillaumecatel/svelte/components/slider'
  import * as Splitter from '@guillaumecatel/svelte/components/splitter'
  import * as Swap from '@guillaumecatel/svelte/components/swap'
  import * as Toggle from '@guillaumecatel/svelte/components/toggle'
  import * as Tooltip from '@guillaumecatel/svelte/components/tooltip'
  import { button, focusRing } from '@guillaumecatel/svelte/recipes'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../../translations/messages.js'
  import Artwork from '../shared/Artwork.svelte'
  import { at, duration, number, pad } from '../shared/format'
  import ModeToggle from '../shared/ModeToggle.svelte'
  import {
    APP,
    COLLECTIONS,
    type Collection,
    LIKED,
    NAVIGATION,
    REPEAT_MODES,
    type RepeatMode,
    SAVED,
    shuffled,
    type TrackRef,
    trackKey,
    type View,
  } from './data'

  /** Back to the start of the track instead of the previous one after… */
  const RESTART_AFTER = 3
  /** Tracks listed in the search results. */
  const TRACK_RESULTS = 8

  // Navigation, without a router: the current view and the views before it.
  let view = $state<View>({ name: 'collection', id: 'low-tides' })
  let history = $state<View[]>([])
  let scroller = $state<HTMLElement | null>(null)
  let query = $state('')

  // Playback.
  let now = $state<TrackRef>({ collection: 'low-tides', index: 0 })
  let playing = $state(false)
  let elapsed = $state(84)
  let volume = $state([70])
  let muted = $state(false)
  let shuffle = $state(false)
  let repeat = $state<RepeatMode>('off')
  /** Tracks added by hand, played before the rest of the collection. */
  let manual = $state<TrackRef[]>([])
  let queueOpen = $state(false)
  let status = $state('')

  let sidebar = $state([22, 78])
  const liked = new SvelteSet(LIKED)
  const saved = new SvelteSet(SAVED)

  const find = (id: string): Collection =>
    COLLECTIONS.find((collection) => collection.id === id) ?? at(COLLECTIONS, 0)
  const trackOf = (ref: TrackRef) => at(find(ref.collection).tracks, ref.index)
  const isNow = (ref: TrackRef) =>
    ref.collection === now.collection && ref.index === now.index
  const minutes = (collection: Collection) =>
    Math.round(
      collection.tracks.reduce((sum, item) => sum + item.length, 0) / 60,
    )
  const typeLabel = (collection: Collection) =>
    collection.type === 'album' ? m.audio_album() : m.audio_playlist()

  const viewed = $derived(view.name === 'collection' ? find(view.id) : null)
  const library = $derived(
    COLLECTIONS.filter((collection) => saved.has(collection.id)),
  )
  const playingFrom = $derived(find(now.collection))
  const track = $derived(trackOf(now))
  /** The library panel shows icons only once narrowed. */
  const compact = $derived((sidebar[0] ?? 22) < 14)

  /** Order of a collection: its track list, or the fixed shuffle order. */
  const orderOf = (collection: Collection) =>
    shuffle
      ? shuffled(collection.tracks.length)
      : collection.tracks.map((_, index) => index)
  /** The rest of the playing collection; all of it again on repeat. */
  const fromCollection = $derived.by((): TrackRef[] => {
    const order = orderOf(playingFrom)
    const position = order.indexOf(now.index)
    const after = order.slice(position + 1)
    const rest =
      repeat === 'all' ? [...after, ...order.slice(0, position)] : after
    return rest.map((index) => ({ collection: now.collection, index }))
  })

  const results = $derived.by(() => {
    const needle = query.trim().toLocaleLowerCase()
    if (!needle) return null
    const matches = (...texts: string[]) =>
      texts.some((text) => text.toLocaleLowerCase().includes(needle))
    const seen = new Set<string>()
    const tracks: TrackRef[] = []
    for (const collection of COLLECTIONS) {
      collection.tracks.forEach((item, index) => {
        const id = `${item.title}|${item.artist}`
        if (!seen.has(id) && matches(item.title, item.artist)) {
          seen.add(id)
          tracks.push({ collection: collection.id, index })
        }
      })
    }
    return {
      collections: COLLECTIONS.filter((collection) =>
        matches(collection.title, collection.artist),
      ),
      tracks: tracks.slice(0, TRACK_RESULTS),
    }
  })

  const repeatLabel: Record<RepeatMode, () => string> = {
    off: m.audio_repeat_off,
    all: m.audio_repeat_all,
    one: m.audio_repeat_one,
  }

  // A simulated playback: one second per second while playing.
  $effect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      if (elapsed + 1 < track.length) elapsed += 1
      else ended()
    }, 1000)
    return () => clearInterval(timer)
  })

  function go(next: View) {
    history.push(view)
    view = next
    scroller?.scrollTo({ top: 0 })
  }

  function back() {
    const previous = history.pop()
    if (previous) view = previous
  }

  function load(ref: TrackRef) {
    now = ref
    elapsed = 0
  }

  function play(ref: TrackRef) {
    if (isNow(ref)) {
      playing = !playing
      return
    }
    load(ref)
    playing = true
  }

  function playCollection(collection: Collection) {
    if (collection.id === now.collection) {
      playing = !playing
      return
    }
    play({ collection: collection.id, index: at(orderOf(collection), 0) })
  }

  /** Next track: the queue first, then the collection, if any is left. */
  function advance(): boolean {
    const queued = manual.shift()
    const next = queued ?? fromCollection[0]
    if (!next) return false
    load(next)
    return true
  }

  function ended() {
    if (repeat === 'one') {
      elapsed = 0
      return
    }
    if (!advance()) {
      playing = false
      elapsed = 0
    }
  }

  function next() {
    if (!advance())
      load({ collection: now.collection, index: at(orderOf(playingFrom), 0) })
  }

  function previous() {
    if (elapsed > RESTART_AFTER) {
      elapsed = 0
      return
    }
    const order = orderOf(playingFrom)
    const position = order.indexOf(now.index)
    load({
      collection: now.collection,
      index: at(order, (position - 1 + order.length) % order.length),
    })
  }

  function cycleRepeat() {
    repeat = at(
      REPEAT_MODES,
      (REPEAT_MODES.indexOf(repeat) + 1) % REPEAT_MODES.length,
    )
  }

  function toggle<T>(set: SvelteSet<T>, value: T) {
    if (set.has(value)) set.delete(value)
    else set.add(value)
  }

  function act(action: string, collection: Collection) {
    if (action === 'queue') {
      manual.push(
        ...collection.tracks.map((_, index) => ({
          collection: collection.id,
          index,
        })),
      )
      status = m.audio_queue_added({ count: collection.tracks.length })
    } else if (action === 'artist') {
      query = collection.artist
      go({ name: 'search' })
    } else if (action === 'copy') {
      navigator.clipboard
        ?.writeText(`${location.origin}/#${collection.id}`)
        .catch(() => {})
      status = m.audio_link_copied()
    }
  }

  const navLink = `flex w-full items-center gap-sm rounded-control px-sm py-xs text-action-md text-fg-muted transition-control hover:text-fg aria-[current=page]:text-fg ${focusRing}`
  const gutter = 'px-lg md:px-2xl'
  const gutterStart = 'ps-lg md:ps-2xl'
  const gutterEnd = 'pe-lg md:pe-2xl'
  const cover = 'border border-border'
  const meta = 'text-caption text-fg-subtle tabular-nums'
</script>

<!-- Play and pause icons, swapped with the playback state. -->
{#snippet playIcon(on: boolean)}
  <Swap.Root
    swap={on}
    effect="scale"
  >
    <Swap.Indicator type="on"><PauseIcon fill="currentColor" /></Swap.Indicator>
    <Swap.Indicator type="off"><PlayIcon fill="currentColor" /></Swap.Indicator>
  </Swap.Root>
{/snippet}

<!-- An outlined heart that fills when saved. -->
{#snippet heart(on: boolean)}
  <Swap.Root
    swap={on}
    effect="scale"
  >
    <Swap.Indicator type="on"><HeartIcon fill="currentColor" /></Swap.Indicator>
    <Swap.Indicator type="off"><HeartIcon /></Swap.Indicator>
  </Swap.Root>
{/snippet}

{#snippet slider(
  label: string,
  values: number[],
  max: number,
  change: (value: number[]) => void,
)}
  <Slider.Root
    size="sm"
    value={values}
    {max}
    aria-label={[label]}
    class="flex-1"
    onValueChange={(details) => change(details.value)}
  >
    <Slider.Control>
      <Slider.Track>
        <Slider.Range />
      </Slider.Track>
      <Slider.Thumb index={0}>
        <Slider.HiddenInput />
      </Slider.Thumb>
    </Slider.Control>
  </Slider.Root>
{/snippet}

{#snippet navigation(mobile: boolean)}
  <nav aria-label={m.audio_main_nav()}>
    <ul
      class={mobile
        ? 'grid grid-cols-3'
        : compact
          ? 'flex flex-col gap-3xs'
          : '-mx-sm flex flex-col gap-3xs'}
    >
      {#each NAVIGATION as item (item.id)}
        <li>
          <button
            type="button"
            class={mobile
              ? `flex w-full flex-col items-center gap-3xs py-xs text-action-sm text-fg-muted transition-control hover:text-fg aria-[current=page]:text-fg ${focusRing}`
              : navLink}
            aria-current={view.name === item.id ? 'page' : undefined}
            aria-label={!mobile && compact ? item.label() : undefined}
            onclick={() => go({ name: item.id })}
          >
            <Icon.Root size={mobile ? 'md' : 'sm'}><item.icon /></Icon.Root>
            {#if mobile || !compact}
              {item.label()}
            {/if}
          </button>
        </li>
      {/each}
    </ul>
  </nav>
{/snippet}

<!-- A saved album or playlist, opening its page. -->
{#snippet collectionLink(collection: Collection, small: boolean)}
  <button
    type="button"
    class="flex w-full items-center gap-sm rounded-element p-3xs text-start transition-control hover:bg-neutral-subtle aria-[current=page]:bg-neutral-subtle {focusRing}"
    aria-current={viewed?.id === collection.id ? 'page' : undefined}
    aria-label={small ? collection.title : undefined}
    onclick={() => go({ name: 'collection', id: collection.id })}
  >
    <Artwork
      seed={collection.seed}
      kind={collection.kind}
      class="size-avatar-lg shrink-0 {cover}"
    />
    {#if !small}
      <span class="flex min-w-0 flex-col">
        <span class="truncate text-body-sm">{collection.title}</span>
        <span class="truncate text-caption text-fg-muted">
          {typeLabel(collection)} ·
          {collection.type === 'album'
            ? collection.artist
            : m.audio_playlist_tracks({ count: collection.tracks.length })}
        </span>
      </span>
    {/if}
  </button>
{/snippet}

<!-- A card of the home and search views: opens the collection or plays it. -->
{#snippet card(collection: Collection)}
  {@const active = collection.id === now.collection && playing}
  <li class="group relative flex flex-col gap-xs">
    <div class="relative">
      <Artwork
        seed={collection.seed}
        kind={collection.kind}
        class="aspect-square w-full {cover}"
      />
      <div class="absolute end-sm bottom-sm z-(--ds-z-raised)">
        <Button.Root
          iconOnly
          aria-label={active
            ? m.common_pause()
            : m.audio_play_collection({ title: collection.title })}
          onclick={() => playCollection(collection)}
        >
          {@render playIcon(active)}
        </Button.Root>
      </div>
    </div>
    <button
      type="button"
      class="flex flex-col text-start after:absolute after:inset-0 {focusRing}"
      onclick={() => go({ name: 'collection', id: collection.id })}
    >
      <span class="truncate text-body-sm group-hover:underline">
        {collection.title}
      </span>
      <span class="truncate text-caption text-fg-muted">
        {typeLabel(collection)} · {collection.artist}
      </span>
    </button>
  </li>
{/snippet}

<!-- A track row of a tracklist or of the search results. -->
{#snippet row(ref: TrackRef, position: number, showPlays: boolean)}
  {@const item = trackOf(ref)}
  {@const active = isNow(ref)}
  {@const key = trackKey(ref)}
  <tr
    class="group relative border-b border-border transition-control hover:bg-neutral-subtle {active
      ? 'bg-neutral-subtle'
      : ''}"
  >
    <td class="py-sm {gutterStart} {meta}">
      <Swap.Root swap={active && playing}>
        <Swap.Indicator type="on">
          <span class="text-fg-muted"
            ><Icon.Root size="sm"><AudioLinesIcon /></Icon.Root></span
          >
        </Swap.Indicator>
        <Swap.Indicator type="off">
          <span class="group-hover:hidden">{pad(position, 2)}</span>
          <span class="hidden text-fg group-hover:inline-flex">
            <Icon.Root size="sm"><PlayIcon fill="currentColor" /></Icon.Root>
          </span>
        </Swap.Indicator>
      </Swap.Root>
    </td>
    <td class="py-sm">
      <span class="flex flex-col items-start">
        <button
          type="button"
          class="text-start after:absolute after:inset-0 {focusRing} {active
            ? 'underline underline-offset-4'
            : ''}"
          aria-label={m.audio_play_track({ title: item.title })}
          aria-pressed={active && playing}
          onclick={() => play(ref)}
        >
          {item.title}
        </button>
        <span class="text-caption text-fg-muted">{item.artist}</span>
      </span>
    </td>
    {#if showPlays}
      <td class="hidden py-sm text-end md:table-cell {meta}">
        {number(item.plays)}
      </td>
    {/if}
    <td class="py-sm text-end">
      <Button.Root
        variant="ghost"
        tone="neutral"
        size="sm"
        iconOnly
        class="relative z-(--ds-z-raised)"
        aria-label={m.audio_like_track({ title: item.title })}
        aria-pressed={liked.has(key)}
        onclick={() => toggle(liked, key)}
      >
        {@render heart(liked.has(key))}
      </Button.Root>
    </td>
    <td class="py-sm text-end {gutterEnd} {meta}">
      {duration(item.length)}
    </td>
  </tr>
{/snippet}

{#snippet tracklist(refs: TrackRef[], label: string, showPlays: boolean)}
  <table class="w-full text-body-sm">
    <caption class="sr-only">
      {label}
    </caption>
    <thead>
      <tr class="border-b border-border text-fg-muted">
        <th
          scope="col"
          class="w-(--ds-space-4xl) py-sm text-start text-overline {gutterStart}"
        >
          #
        </th>
        <th
          scope="col"
          class="py-sm text-start text-overline"
        >
          {m.audio_col_title()}
        </th>
        {#if showPlays}
          <th
            scope="col"
            class="hidden py-sm text-end text-overline md:table-cell"
          >
            {m.audio_col_plays()}
          </th>
        {/if}
        <th
          scope="col"
          class="py-sm text-overline"
        >
          <span class="sr-only">{m.audio_col_saved()}</span>
        </th>
        <th
          scope="col"
          class="py-sm text-end text-overline {gutterEnd}"
        >
          <Icon.Root
            size="sm"
            label={m.audio_col_duration()}
            ><ClockIcon /></Icon.Root
          >
        </th>
      </tr>
    </thead>
    <tbody>
      {#each refs as ref, index (trackKey(ref))}
        {@render row(ref, index + 1, showPlays)}
      {/each}
    </tbody>
  </table>
{/snippet}

{#snippet collectionPage(collection: Collection)}
  {@const current = collection.id === now.collection && playing}
  {@const isSaved = saved.has(collection.id)}
  <header
    class="flex flex-col gap-lg border-b border-border {gutter} pb-lg md:flex-row md:items-end md:gap-2xl md:pb-2xl"
  >
    <Artwork
      seed={collection.seed}
      kind={collection.kind}
      label={m.audio_cover({ title: collection.title })}
      class="size-(--ds-space-7xl) shrink-0 self-center md:self-auto {cover}"
    />
    <div class="flex min-w-0 flex-col gap-md">
      <p class="text-overline text-fg-muted">{typeLabel(collection)}</p>
      <h1 class="text-display text-balance md:text-display-lg">
        {collection.title}
      </h1>
      <p class="text-body-sm text-fg-muted">
        <span class="text-fg">{collection.artist}</span>
        ·
        {m.audio_album_meta({
          year: collection.year,
          count: collection.tracks.length,
          minutes: minutes(collection),
        })}
      </p>
      <div class="flex items-center gap-xs">
        <!-- Only the icon swaps: the text changes in place. -->
        <Button.Root
          size="lg"
          onclick={() => playCollection(collection)}
        >
          {@render playIcon(current)}
          {current ? m.common_pause() : m.common_play()}
        </Button.Root>
        <Tooltip.Root>
          <Tooltip.Trigger>
            {#snippet asChild(props)}
              <button
                type="button"
                {...props({
                  'aria-label': m.audio_save(),
                  'aria-pressed': isSaved,
                  onclick: () => toggle(saved, collection.id),
                })}
                class={button({
                  variant: isSaved ? 'subtle' : 'ghost',
                  tone: 'neutral',
                  size: 'lg',
                  iconOnly: true,
                })}
              >
                {@render heart(isSaved)}
              </button>
            {/snippet}
          </Tooltip.Trigger>
          <Portal.Root>
            <Tooltip.Positioner>
              <Tooltip.Content>
                <Tooltip.Arrow>
                  <Tooltip.ArrowTip />
                </Tooltip.Arrow>
                {isSaved ? m.audio_save_remove() : m.audio_save_add()}
              </Tooltip.Content>
            </Tooltip.Positioner>
          </Portal.Root>
        </Tooltip.Root>
        <Menu.Root onSelect={(details) => act(details.value, collection)}>
          <Menu.Trigger>
            {#snippet asChild(props)}
              <button
                type="button"
                {...props({ 'aria-label': m.audio_more() })}
                class={button({
                  variant: 'ghost',
                  tone: 'neutral',
                  size: 'lg',
                  iconOnly: true,
                })}
              >
                <EllipsisIcon />
              </button>
            {/snippet}
          </Menu.Trigger>
          <Portal.Root>
            <Menu.Positioner>
              <Menu.Content>
                <Menu.Item value="queue"
                  ><ListPlusIcon />{m.audio_menu_add_queue()}</Menu.Item
                >
                <Menu.Item value="artist"
                  ><UserRoundIcon />{m.audio_menu_artist()}</Menu.Item
                >
                <Menu.Separator />
                <Menu.Item value="copy"
                  ><LinkIcon />{m.audio_menu_copy_link()}</Menu.Item
                >
              </Menu.Content>
            </Menu.Positioner>
          </Portal.Root>
        </Menu.Root>
      </div>
    </div>
  </header>
  <section class="pb-lg">
    {@render tracklist(
      collection.tracks.map((_, index) => ({
        collection: collection.id,
        index,
      })),
      m.audio_tracklist(),
      collection.type === 'album',
    )}
  </section>
{/snippet}

{#snippet homePage()}
  <div class="flex flex-col gap-xl {gutter} pb-2xl">
    <h1 class="text-display md:text-display-lg">{m.audio_home_title()}</h1>
    <section
      aria-labelledby="home-recent"
      class="flex flex-col gap-md"
    >
      <h2
        id="home-recent"
        class="text-overline text-fg-muted"
      >
        {m.audio_home_recent()}
      </h2>
      <ul class="grid grid-cols-2 gap-lg sm:grid-cols-3 xl:grid-cols-5">
        {#each COLLECTIONS as collection (collection.id)}
          {@render card(collection)}
        {/each}
      </ul>
    </section>
  </div>
{/snippet}

{#snippet searchPage()}
  <div class="flex flex-col gap-xl pb-2xl">
    <div class="flex flex-col gap-lg {gutter}">
      <h1 class="text-display md:text-display-lg">{m.audio_nav_search()}</h1>
      <search>
        <form onsubmit={(event) => event.preventDefault()}>
          <Field.Root class="relative">
            <Field.Label class="sr-only">{m.audio_nav_search()}</Field.Label>
            <Field.Input
              type="search"
              bind:value={query}
              placeholder={m.audio_search_placeholder()}
              class="pe-3xl [&::-webkit-search-cancel-button]:appearance-none"
            />
            {#if query}
              <div class="absolute inset-y-0 end-3xs flex items-center">
                <Button.Root
                  variant="ghost"
                  tone="neutral"
                  size="sm"
                  iconOnly
                  aria-label={m.audio_search_clear()}
                  onclick={() => (query = '')}
                >
                  <XIcon />
                </Button.Root>
              </div>
            {/if}
          </Field.Root>
        </form>
      </search>
    </div>
    {#if !results}
      <p class="{gutter} text-body-md text-fg-muted">
        {m.audio_search_prompt()}
      </p>
    {:else if results.collections.length === 0 && results.tracks.length === 0}
      <p
        class="{gutter} text-body-md text-fg-muted"
        role="status"
      >
        {m.audio_search_empty({ query: query.trim() })}
      </p>
    {:else}
      <p
        class="sr-only"
        role="status"
      >
        {m.audio_search_count({
          count: results.collections.length + results.tracks.length,
        })}
      </p>
      {#if results.collections.length > 0}
        <section
          aria-labelledby="search-collections"
          class="flex flex-col gap-md {gutter}"
        >
          <h2
            id="search-collections"
            class="text-overline text-fg-muted"
          >
            {m.audio_search_collections()}
          </h2>
          <ul class="grid grid-cols-2 gap-lg sm:grid-cols-3 xl:grid-cols-5">
            {#each results.collections as collection (collection.id)}
              {@render card(collection)}
            {/each}
          </ul>
        </section>
      {/if}
      {#if results.tracks.length > 0}
        <section
          aria-labelledby="search-tracks"
          class="flex flex-col gap-md"
        >
          <h2
            id="search-tracks"
            class="{gutter} text-overline text-fg-muted"
          >
            {m.audio_search_tracks()}
          </h2>
          {@render tracklist(results.tracks, m.audio_search_tracks(), false)}
        </section>
      {/if}
    {/if}
  </div>
{/snippet}

{#snippet libraryPage()}
  <div class="flex flex-col gap-xl {gutter} pb-2xl">
    <h1 class="text-display md:text-display-lg">{m.audio_your_library()}</h1>
    {#if library.length === 0}
      <p class="text-body-md text-fg-muted">{m.audio_library_empty()}</p>
    {:else}
      <ul class="flex flex-col gap-xs">
        {#each library as collection (collection.id)}
          <li>{@render collectionLink(collection, false)}</li>
        {/each}
      </ul>
    {/if}
  </div>
{/snippet}

<div
  class="grid h-dvh grid-rows-[auto_1fr_auto_auto] bg-bg-canvas text-fg lg:grid-rows-[1fr_auto]"
>
  <!-- Mobile header -->
  <header
    class="flex items-center justify-between border-b border-border px-lg py-xs lg:hidden"
  >
    <p class="text-heading-sm">{APP.name}</p>
    <ModeToggle />
  </header>

  <Splitter.Root
    panels={[
      { id: 'library', minSize: 8, maxSize: 35 },
      { id: 'main', minSize: 50 },
    ]}
    bind:size={sidebar}
    class="min-h-0"
  >
    <!-- Library: the panel clips, the inner element scrolls. -->
    <Splitter.Panel
      id="library"
      class="max-lg:hidden"
    >
      <div class="size-full overflow-y-auto">
        <aside
          aria-label={m.audio_your_library()}
          class="flex flex-col gap-xl {compact ? 'items-center p-sm' : 'p-lg'}"
        >
          <div class="flex items-center justify-between gap-sm">
            {#if !compact}
              <p class="text-heading-sm">{APP.name}</p>
            {/if}
            <ModeToggle />
          </div>
          {@render navigation(false)}
          <section
            aria-labelledby="library-title"
            class="flex flex-col gap-sm"
          >
            <h2
              id="library-title"
              class="text-overline text-fg-muted {compact ? 'sr-only' : ''}"
            >
              {m.audio_your_library()}
            </h2>
            <ul class="flex flex-col gap-xs">
              {#each library as collection (collection.id)}
                <li>{@render collectionLink(collection, compact)}</li>
              {/each}
            </ul>
          </section>
        </aside>
      </div>
    </Splitter.Panel>
    <Splitter.ResizeTrigger
      id="library:main"
      aria-label={m.audio_resize_library()}
      class="max-lg:hidden"
    >
      <Splitter.ResizeTriggerIndicator />
    </Splitter.ResizeTrigger>

    <Splitter.Panel id="main">
      <div
        bind:this={scroller}
        class="size-full overflow-y-auto"
      >
        <main class="flex min-w-0 flex-col">
          <div class="{gutter} py-sm">
            <Button.Root
              variant="ghost"
              tone="neutral"
              size="sm"
              iconOnly
              disabled={history.length === 0}
              aria-label={m.audio_back()}
              onclick={back}
            >
              <ArrowLeftIcon class="rtl:-scale-x-100" />
            </Button.Root>
          </div>
          {#if view.name === 'home'}
            {@render homePage()}
          {:else if view.name === 'search'}
            {@render searchPage()}
          {:else if view.name === 'library'}
            {@render libraryPage()}
          {:else if viewed}
            {@render collectionPage(viewed)}
          {/if}
        </main>
      </div>
    </Splitter.Panel>
  </Splitter.Root>

  <!-- Now playing: the volume sits on the row of the progress bar. -->
  <section
    aria-label={m.audio_now_playing()}
    class="grid grid-cols-[1fr_auto] items-center gap-x-lg gap-y-2xs border-t border-border bg-surface px-lg py-sm md:grid-cols-[1fr_2fr_1fr]"
  >
    <button
      type="button"
      class="flex min-w-0 items-center gap-sm text-start md:col-start-1 md:row-span-2 md:row-start-1 {focusRing}"
      onclick={() => go({ name: 'collection', id: playingFrom.id })}
    >
      <!-- The accessible name keeps the visible text (WCAG 2.5.3). -->
      <span class="sr-only"
        >{m.audio_open_playing({ title: playingFrom.title })}</span
      >
      <Artwork
        seed={playingFrom.seed}
        kind={playingFrom.kind}
        class="size-avatar-lg shrink-0 {cover}"
      />
      <span class="flex min-w-0 flex-col">
        <span class="truncate text-body-sm">{track.title}</span>
        <span class="truncate text-caption text-fg-muted">{track.artist}</span>
      </span>
    </button>

    <div
      class="flex items-center justify-end gap-xs md:col-start-2 md:row-start-1 md:justify-center"
    >
      <Toggle.Root
        size="sm"
        bind:pressed={shuffle}
        aria-label={m.audio_shuffle()}
        class="max-md:hidden"
        ><ShuffleIcon /></Toggle.Root
      >
      <Button.Root
        variant="ghost"
        tone="neutral"
        size="sm"
        iconOnly
        aria-label={m.audio_previous()}
        onclick={previous}
        ><SkipBackIcon /></Button.Root
      >
      <Button.Root
        iconOnly
        aria-label={playing ? m.common_pause() : m.common_play()}
        onclick={() => (playing = !playing)}
      >
        {@render playIcon(playing)}
      </Button.Root>
      <Button.Root
        variant="ghost"
        tone="neutral"
        size="sm"
        iconOnly
        aria-label={m.audio_next()}
        onclick={next}
        ><SkipForwardIcon /></Button.Root
      >
      <!-- Three modes: off, the whole collection, the current track. -->
      <Button.Root
        variant={repeat === 'off' ? 'ghost' : 'subtle'}
        tone="neutral"
        size="sm"
        iconOnly
        class="max-md:hidden"
        aria-label={repeatLabel[repeat]()}
        onclick={cycleRepeat}
      >
        <Swap.Root
          swap={repeat === 'one'}
          effect="flip"
        >
          <Swap.Indicator type="on"><Repeat1Icon /></Swap.Indicator>
          <Swap.Indicator type="off"><RepeatIcon /></Swap.Indicator>
        </Swap.Root>
      </Button.Root>
    </div>

    <div
      class="col-span-2 flex items-center gap-sm md:col-span-1 md:col-start-2 md:row-start-2 {meta}"
    >
      <span>{duration(elapsed)}</span>
      {@render slider(
        m.audio_seek(),
        [elapsed],
        track.length,
        (value) => (elapsed = value[0] ?? 0),
      )}
      <span>{duration(track.length)}</span>
    </div>

    <div class="hidden justify-end md:col-start-3 md:row-start-1 md:flex">
      <Toggle.Root
        size="sm"
        bind:pressed={queueOpen}
        aria-label={m.audio_queue()}
        ><ListMusicIcon /></Toggle.Root
      >
    </div>

    <div
      class="hidden items-center justify-end gap-xs md:col-start-3 md:row-start-2 md:flex"
    >
      <Toggle.Root
        size="sm"
        bind:pressed={muted}
        aria-label={m.audio_mute()}
      >
        <Swap.Root swap={muted}>
          <Swap.Indicator type="on"><VolumeXIcon /></Swap.Indicator>
          <Swap.Indicator type="off"><Volume2Icon /></Swap.Indicator>
        </Swap.Root>
      </Toggle.Root>
      <div class="flex w-(--ds-space-6xl)">
        {@render slider(
          m.audio_volume(),
          muted ? [0] : volume,
          100,
          (value) => {
            volume = value
            muted = (value[0] ?? 0) === 0
          },
        )}
      </div>
    </div>
  </section>

  <!-- Mobile navigation -->
  <div class="border-t border-border bg-surface lg:hidden">
    {@render navigation(true)}
  </div>

  <p
    class="sr-only"
    role="status"
  >
    {status}
  </p>
</div>

{#snippet queueItem(ref: TrackRef, position: number)}
  {@const item = trackOf(ref)}
  <li>
    <button
      type="button"
      class="flex w-full items-center gap-sm border-b border-border py-xs text-start transition-control hover:bg-neutral-subtle {focusRing}"
      aria-label={m.audio_play_track({ title: item.title })}
      onclick={() => play(ref)}
    >
      <span class={meta}>{pad(position, 2)}</span>
      <span class="flex min-w-0 flex-1 flex-col">
        <span class="truncate text-body-sm">{item.title}</span>
        <span class="truncate text-caption text-fg-muted">{item.artist}</span>
      </span>
      <span class={meta}>{duration(item.length)}</span>
    </button>
  </li>
{/snippet}

<Drawer.Root
  bind:open={queueOpen}
  swipeDirection="end"
>
  <Portal.Root>
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content>
        <Drawer.Title>{m.audio_queue()}</Drawer.Title>
        <Drawer.Description>
          {shuffle ? m.audio_queue_shuffled() : m.audio_queue_in_order()}
        </Drawer.Description>

        <section
          aria-labelledby="queue-now"
          class="flex flex-col gap-xs"
        >
          <h3
            id="queue-now"
            class="text-overline text-fg-muted"
          >
            {m.audio_now_playing()}
          </h3>
          <p class="flex items-center gap-sm border-y border-border py-xs">
            <Artwork
              seed={playingFrom.seed}
              kind={playingFrom.kind}
              class="size-avatar-md shrink-0 {cover}"
            />
            <span class="flex min-w-0 flex-col">
              <span class="truncate text-body-sm">{track.title}</span>
              <span class="truncate text-caption text-fg-muted"
                >{track.artist}</span
              >
            </span>
          </p>
        </section>

        {#if manual.length > 0}
          <section
            aria-labelledby="queue-manual"
            class="flex flex-col gap-xs"
          >
            <div class="flex items-center justify-between gap-sm">
              <h3
                id="queue-manual"
                class="text-overline text-fg-muted"
              >
                {m.audio_next_in_queue()}
              </h3>
              <Button.Root
                variant="ghost"
                tone="neutral"
                size="sm"
                onclick={() => (manual = [])}
                >{m.audio_clear_queue()}</Button.Root
              >
            </div>
            <ol class="flex flex-col">
              {#each manual as ref, position (`${trackKey(ref)}-${position}`)}
                {@render queueItem(ref, position + 1)}
              {/each}
            </ol>
          </section>
        {/if}

        <section
          aria-labelledby="queue-next"
          class="flex min-h-0 flex-col gap-xs"
        >
          <h3
            id="queue-next"
            class="text-overline text-fg-muted"
          >
            {m.audio_next_from({ title: playingFrom.title })}
          </h3>
          {#if fromCollection.length === 0}
            <p class="text-body-sm text-fg-muted">{m.audio_queue_empty()}</p>
          {:else}
            <ol class="flex flex-col">
              {#each fromCollection as ref, position (trackKey(ref))}
                {@render queueItem(ref, position + 1)}
              {/each}
            </ol>
          {/if}
        </section>

        <Drawer.CloseTrigger aria-label={m.common_close()}
          ><XIcon /></Drawer.CloseTrigger
        >
      </Drawer.Content>
    </Drawer.Positioner>
  </Portal.Root>
</Drawer.Root>
