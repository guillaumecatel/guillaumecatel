<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { useMediaPlayer } from './context'
  import Slider from './Slider.svelte'

  /**
   * The volume, from 0 to 100 %: 0 while muted. Hidden in a player narrower
   * than `sm`, where the `MuteTrigger` and the ↑/↓ shortcuts remain.
   */
  interface Props
    extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange' | 'children'> {
    ref?: HTMLDivElement | null
  }

  let { ref = $bindable(null), ...props }: Props = $props()

  const player = useMediaPlayer()
  const value = $derived(player.muted ? 0 : player.volume)
</script>

<Slider
  data-component="MediaPlayer.Volume"
  width="volume"
  bind:ref
  {value}
  max={1}
  step={0.05}
  pageStep={0.2}
  label={player.t.volume}
  valueText="{Math.round(value * 100)}%"
  ranges={[]}
  onchange={player.setVolume}
  {...props}
/>
