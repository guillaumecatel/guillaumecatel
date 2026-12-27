<script lang="ts">
  import AudioLinesIcon from '@lucide/svelte/icons/audio-lines'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as MediaCard from '@guillaumecatel/svelte/components/media-card'
  import * as Swap from '@guillaumecatel/svelte/components/swap'

  import type { CollectionSummary } from '#/lib/catalog/types'
  import { CARD_SIZES } from '#/lib/images'
  import { playCollection, sourceOf } from '#/lib/player/collection'
  import { player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import Picture from './Picture.svelte'

  interface Props extends CollectionSummary {
    /** The width of the card (`<img sizes>`): a shelf's by default. */
    sizes?: string
    /** Its cover is the page's largest paint: loaded at once and first. */
    priority?: boolean
  }

  const {
    id,
    title,
    description,
    type,
    cover,
    sizes = CARD_SIZES.shelf,
    priority = false,
  }: Props = $props()

  /**
   * An artist: a round picture. An artist or a radio: what it is in place
   * of a description.
   */
  const isArtist = $derived(type === 'artist')

  /**
   * Its album or playlist loaded in the player, its action stays shown (as
   * pressed): audio lines while it plays, pause under the pointer or the
   * focus, like the rows of a track list.
   */
  const source = $derived(sourceOf(type, id))
  const loaded = $derived($player.source === source)
  const playing = $derived(loaded && $player.playing)

  /** Under the pointer, or holding the focus. */
  let active = $state(false)
  let loading = $state(false)

  /** Loads its tracks (an artist: its top ones), then plays them. */
  const toggle = async () => {
    if (loaded) {
      togglePlaying()
      return
    }
    if (loading) return
    loading = true
    try {
      await playCollection(type, id)
    } catch (error) {
      console.error(error)
    } finally {
      loading = false
    }
  }
</script>

<MediaCard.Root
  interactive
  onpointerenter={() => (active = true)}
  onpointerleave={() => (active = false)}
  onfocusin={() => (active = true)}
  onfocusout={() => (active = false)}
>
  <MediaCard.Media>
    <Picture
      data-cover={`${type}/${id}`}
      src={cover}
      {sizes}
      {priority}
      alt=""
      ratio="square"
      shape={isArtist ? 'circle' : 'rounded'}
      bordered
    />
    <MediaCard.Action>
      <Button.Root
        iconOnly
        aria-label={playing
          ? m['examples.music-streaming-app.home.pause']({ title })
          : m['examples.music-streaming-app.home.play']({ title })}
        aria-pressed={playing}
        aria-busy={loading}
        onclick={toggle}
      >
        <!-- Play; once it plays, audio lines (pause under the pointer). -->
        <Swap.Root swap={playing}>
          <Swap.Indicator type="on">
            <Swap.Root swap={active}>
              <Swap.Indicator type="on">
                <PauseIcon fill="currentColor" />
              </Swap.Indicator>
              <Swap.Indicator type="off">
                <AudioLinesIcon />
              </Swap.Indicator>
            </Swap.Root>
          </Swap.Indicator>
          <Swap.Indicator type="off">
            <PlayIcon fill="currentColor" />
          </Swap.Indicator>
        </Swap.Root>
      </Button.Root>
    </MediaCard.Action>
  </MediaCard.Media>
  <MediaCard.Content>
    <MediaCard.Title dir="auto">
      <Link.Root
        href={localizeHref(`/${type}/${id}`)}
        underline="hover"
        overlay
      >
        {title}
      </Link.Root>
    </MediaCard.Title>
    <MediaCard.Description dir="auto">
      {#if isArtist}
        {m['examples.music-streaming-app.pages.artist.title']()}
      {:else if type === 'radio'}
        {m['examples.music-streaming-app.pages.radio.title']()}
      {:else}
        {description}
      {/if}
    </MediaCard.Description>
  </MediaCard.Content>
</MediaCard.Root>
