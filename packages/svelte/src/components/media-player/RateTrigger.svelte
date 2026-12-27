<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import { mediaPlayer } from '@guillaumecatel/recipes/components/media-player'

  import { useMediaPlayer } from './context'
  import Trigger from './Trigger.svelte'

  /**
   * Cycles through the playback speeds. Shows the speed ("1.5×"), which its
   * label repeats ("Playback speed 1.5×").
   */
  interface Props extends Omit<HTMLButtonAttributes, 'children'> {
    ref?: HTMLButtonElement | null
    /** Speeds, in order. */
    rates?: number[]
  }

  let {
    ref = $bindable(null),
    rates = [0.5, 0.75, 1, 1.25, 1.5, 2],
    onclick,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const slots = $derived(
    mediaPlayer({ variant: player.variant, size: player.size }),
  )
  const text = $derived(`${player.playbackRate}×`)

  const next = () => {
    const index = rates.indexOf(player.playbackRate)
    player.playbackRate = rates[(index + 1) % rates.length] ?? 1
  }
</script>

<Trigger
  data-component="MediaPlayer.RateTrigger"
  bind:ref
  hideIn="sm"
  label="{player.t.playbackRate} {text}"
  onclick={(event) => {
    onclick?.(event)
    if (!event.defaultPrevented) next()
  }}
  {...props}
>
  <span
    aria-hidden="true"
    class={slots.rate()}
    >{text}</span
  >
</Trigger>
