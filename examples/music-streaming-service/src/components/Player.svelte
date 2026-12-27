<script lang="ts">
  import type { Snippet } from 'svelte'

  import * as MediaPlayer from '@guillaumecatel/svelte/components/media-player'

  import { fetchPreview } from '#/lib/catalog/client'
  import { position, startOf } from '#/lib/player/position.svelte'
  import {
    next,
    player,
    replaceSource,
    setPlaying,
    type Track,
  } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  /**
   * Plays the track loaded in the store: the design system's media player,
   * with the audio, around its parts (`children`: header, controls…). The
   * store and the audio stay in step: a play button of the page plays it,
   * its own controls pause it. At its end, the next track of the queue
   * plays, or the same one again (`repeat: 'one'`, a loop). Its position
   * is shared (`position`), for the controls outside the player.
   *
   * Deezer signs the previews for 15 minutes: when one fails, a fresh URL
   * replaces it, once per track.
   */
  interface Props {
    track: Track
    children: Snippet
  }

  const { track, children }: Props = $props()

  // A new track starts from the beginning: the position is kept by the
  // player, which the new audio element would take.
  // Its start: where it was left (a reload), or its beginning.
  $effect.pre(() => {
    position.time = startOf(track.id)
  })

  /** The tracks whose preview was refreshed already: no retry loop. */
  const refreshed = new Set<string>()

  const refresh = async () => {
    const { id } = track
    if (refreshed.has(id)) return
    refreshed.add(id)
    try {
      replaceSource(id, await fetchPreview(id))
    } catch (error) {
      console.error(error)
    }
  }

  /** Its messages, each named in full so the bundle keeps only these. */
  const MESSAGES = {
    play: m['examples.music-streaming-app.player.controls.play'],
    pause: m['examples.music-streaming-app.player.controls.pause'],
    seek: m['examples.music-streaming-app.player.controls.seek'],
    volume: m['examples.music-streaming-app.player.controls.volume'],
    mute: m['examples.music-streaming-app.player.controls.mute'],
  }
  const t = (key: keyof typeof MESSAGES) => MESSAGES[key]()

  const translations: Partial<MediaPlayer.MediaPlayerTranslations> = {
    play: t('play'),
    pause: t('pause'),
    seek: t('seek'),
    volume: t('volume'),
    mute: t('mute'),
    timeText: (current, duration) =>
      m['examples.music-streaming-app.player.controls.time_text']({
        current,
        duration,
      }),
  }
</script>

<MediaPlayer.Root
  variant="minimal"
  size="sm"
  {translations}
  bind:paused={() => !$player.playing, (paused) => setPlaying(!paused)}
  bind:currentTime={() => position.time, (time) => (position.time = time)}
>
  <!-- A new element per track. -->
  {#key track.id}
    <MediaPlayer.Audio
      src={track.src}
      autoplay={$player.playing}
      loop={$player.repeat === 'one'}
      onended={next}
      onerror={refresh}
    />
  {/key}
  {@render children()}
</MediaPlayer.Root>
