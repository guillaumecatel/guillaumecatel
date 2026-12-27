<script lang="ts">
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Swap from '@guillaumecatel/svelte/components/swap'

  import AppLocale from '#/components/AppLocale.svelte'
  import { playable } from '#/helpers'
  import type { CollectionTrack } from '#/lib/catalog/types'
  import { play, player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  /**
   * Plays a list from its first track (those with a preview), or pauses it
   * while it plays: the main action of a page of tracks.
   */
  interface Props {
    tracks: readonly CollectionTrack[]
    /** What they belong to (`{type}/{id}`, `liked`), for the player. */
    source: string
  }

  const { tracks, source }: Props = $props()

  const loaded = $derived($player.source === source)
  const playing = $derived(loaded && $player.playing)

  const toggle = () => {
    if (loaded) return togglePlaying()
    const [first, ...rest] = tracks.filter((track) => track.src).map(playable)
    if (first) play(first, rest, source)
  }
</script>

<AppLocale>
  <Button.Root
    size="lg"
    onclick={toggle}
  >
    <Swap.Root swap={playing}>
      <Swap.Indicator type="on">
        <PauseIcon fill="currentColor" />
      </Swap.Indicator>
      <Swap.Indicator type="off">
        <PlayIcon fill="currentColor" />
      </Swap.Indicator>
    </Swap.Root>
    {playing
      ? m['examples.music-streaming-app.collection.pause']()
      : m['examples.music-streaming-app.collection.play']()}
  </Button.Root>
</AppLocale>
