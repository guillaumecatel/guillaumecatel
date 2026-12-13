<script lang="ts">
  import { onDestroy, untrack } from 'svelte'
  import type { HTMLAudioAttributes } from 'svelte/elements'

  import { useMediaPlayer } from './context'

  /**
   * The audio, without its native controls: nothing shows, the controls of
   * the player drive it. Its children are its sources.
   */
  interface Props extends HTMLAudioAttributes {
    ref?: HTMLAudioElement | null
  }

  let {
    ref = $bindable(null),
    children,
    onwaiting,
    onplaying,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  player.kind = 'audio'

  /**
   * An element removed while it loads says it paused once it is gone: that
   * would pause the next one, which the player keeps playing.
   */
  let gone = false
  onDestroy(() => {
    gone = true
  })
  const setPaused = (paused: boolean) => {
    if (!gone) player.paused = paused
  }

  // Runs again only when the element changes: the state it reads and
  // writes is not a dependency.
  $effect(() => {
    const media = ref
    if (!media) return
    return untrack(() => connect(media))
  })

  const connect = (media: HTMLAudioElement) => {
    player.media = media
    player.detectSupport()
    return () => {
      player.media = null
    }
  }
</script>

<!-- biome-ignore lint/a11y/useMediaCaption: the captions are a `<track>` among its children. -->
<audio
  data-component="MediaPlayer.Audio"
  bind:this={ref}
  bind:paused={() => player.paused, setPaused}
  bind:currentTime={player.currentTime}
  bind:volume={player.volume}
  bind:muted={player.muted}
  bind:playbackRate={player.playbackRate}
  bind:duration={player.duration}
  bind:buffered={player.buffered}
  bind:seeking={player.seeking}
  bind:ended={player.ended}
  preload="metadata"
  onwaiting={(event) => {
    onwaiting?.(event)
    player.waiting = true
  }}
  onplaying={(event) => {
    onplaying?.(event)
    player.waiting = false
  }}
  {...props}
>
  {@render children?.()}
</audio>
