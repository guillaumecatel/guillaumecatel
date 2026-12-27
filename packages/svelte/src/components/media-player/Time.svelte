<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { mediaPlayer } from '@guillaumecatel/recipes/components/media-player'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMediaPlayer } from './context'
  import { formatTime } from './state.svelte'

  /**
   * A time of the media: the position, the duration, or the time remaining.
   * Not announced as it changes: the `Seek` bar gives it on demand.
   */
  interface Props extends HTMLAttributes<HTMLSpanElement> {
    ref?: HTMLSpanElement | null
    type?: 'current' | 'duration' | 'remaining'
  }

  let {
    ref = $bindable(null),
    type = 'current',
    class: className,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const slots = $derived(
    mediaPlayer({ variant: player.variant, size: player.size }),
  )
  const text = $derived.by(() => {
    if (type === 'current') return formatTime(player.currentTime)
    if (type === 'duration') return formatTime(player.duration)
    return `-${formatTime(player.duration - player.currentTime)}`
  })
</script>

<span
  data-component="MediaPlayer.Time"
  data-type={type}
  dir="ltr"
  bind:this={ref}
  class={cx(slots.time(), className)}
  {...props}
  >{text}</span
>
