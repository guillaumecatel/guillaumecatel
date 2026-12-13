<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { useMediaPlayer } from './context'
  import Slider from './Slider.svelte'
  import { formatTime } from './state.svelte'

  /**
   * The timeline: shows the position and what is loaded, seeks when dragged
   * or moved with the keyboard (arrows by `step`, Page Up and Page Down by
   * `pageStep`). Its value reads "1:02 of 4:12".
   */
  interface Props
    extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange' | 'children'> {
    ref?: HTMLDivElement | null
    /** Seconds the arrow keys move it by. */
    step?: number
    /** Seconds Page Up and Page Down move it by. */
    pageStep?: number
  }

  let {
    ref = $bindable(null),
    step = 5,
    pageStep = 30,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const max = $derived(player.seekable ? player.duration : 0)
  const valueText = $derived(
    player.t.timeText(
      formatTime(player.currentTime),
      formatTime(player.duration),
    ),
  )
</script>

<Slider
  data-component="MediaPlayer.Seek"
  width="seek"
  bind:ref
  value={player.currentTime}
  {max}
  {step}
  {pageStep}
  label={player.t.seek}
  {valueText}
  disabled={!player.seekable}
  ranges={player.buffered}
  onchange={player.seekTo}
  onscrub={(dragging) => {
    player.scrubbing = dragging
  }}
  {...props}
/>
