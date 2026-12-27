<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { mediaPlayer } from '@guillaumecatel/recipes/components/media-player'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMediaPlayer } from './context'

  /**
   * The row of controls: triggers, `Seek`, `Volume`, `Time`, `Spacer`. Over
   * the bottom of the video in the `overlay` variant, where the captions
   * rise above it. From left to right in every language: a media timeline
   * reads like a tape, not like a text.
   */
  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const slots = $derived(
    mediaPlayer({ variant: player.variant, size: player.size }),
  )

  // Its height over the video, for the captions to clear it while it shows.
  let height = $state(0)
  $effect(() => {
    if (!ref || player.variant !== 'overlay') return
    const observer = new ResizeObserver(([entry]) => {
      height = entry?.borderBoxSize[0]?.blockSize ?? 0
    })
    observer.observe(ref)
    return () => observer.disconnect()
  })
  $effect(() => {
    const root = player.root
    if (!root || player.variant !== 'overlay') return
    const shown = player.idle ? 0 : height
    root.style.setProperty('--media-player-controls-height', `${shown}px`)
    return () => root.style.removeProperty('--media-player-controls-height')
  })
</script>

<div
  data-component="MediaPlayer.Controls"
  dir="ltr"
  bind:this={ref}
  class={cx(slots.controls(), className)}
  {...props}
>
  {@render children?.()}
</div>
