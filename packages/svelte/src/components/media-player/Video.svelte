<script lang="ts">
  import { onDestroy, untrack } from 'svelte'
  import type { HTMLVideoAttributes } from 'svelte/elements'

  import { mediaPlayer } from '@guillaumecatel/recipes/components/media-player'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMediaPlayer } from './context'

  /**
   * The video, without its native controls. Its children are its sources
   * and its `<track kind="captions">`, shown by the `Captions` part.
   */
  interface Props extends HTMLVideoAttributes {
    ref?: HTMLVideoElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    onwaiting,
    onplaying,
    onloadedmetadata,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  player.kind = 'video'
  const slots = $derived(
    mediaPlayer({ variant: player.variant, size: player.size }),
  )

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

  const connect = (media: HTMLVideoElement) => {
    player.media = media
    player.detectSupport()
    player.findTrack()
    const tracks = media.textTracks
    const onEnter = () => {
      player.pip = true
    }
    const onLeave = () => {
      player.pip = false
    }
    tracks.addEventListener('addtrack', player.findTrack)
    tracks.addEventListener('removetrack', player.findTrack)
    media.addEventListener('enterpictureinpicture', onEnter)
    media.addEventListener('leavepictureinpicture', onLeave)
    return () => {
      tracks.removeEventListener('addtrack', player.findTrack)
      tracks.removeEventListener('removetrack', player.findTrack)
      media.removeEventListener('enterpictureinpicture', onEnter)
      media.removeEventListener('leavepictureinpicture', onLeave)
      player.media = null
    }
  }
</script>

<!-- biome-ignore lint/a11y/useMediaCaption: the captions are a `<track>` among its children. -->
<video
  data-component="MediaPlayer.Video"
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
  playsinline
  preload="metadata"
  class={cx(slots.media(), className)}
  onwaiting={(event) => {
    onwaiting?.(event)
    player.waiting = true
  }}
  onplaying={(event) => {
    onplaying?.(event)
    player.waiting = false
  }}
  onloadedmetadata={(event) => {
    onloadedmetadata?.(event)
    player.findTrack()
  }}
  {...props}
>
  {@render children?.()}
</video>
