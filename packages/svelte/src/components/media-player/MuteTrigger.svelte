<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import { useMediaPlayer } from './context'
  import Trigger from './Trigger.svelte'

  /** Mutes and unmutes (pressed while muted). */
  interface Props extends Omit<HTMLButtonAttributes, 'children'> {
    ref?: HTMLButtonElement | null
    /** The icon, given the state. */
    children?: Snippet<[{ muted: boolean; volume: number }]>
  }

  let { ref = $bindable(null), children, onclick, ...props }: Props = $props()

  const player = useMediaPlayer()
  const state = $derived({ muted: player.muted, volume: player.volume })
</script>

<Trigger
  data-component="MediaPlayer.MuteTrigger"
  bind:ref
  label={player.t.mute}
  aria-pressed={player.muted}
  onclick={(event) => {
    onclick?.(event)
    if (!event.defaultPrevented) player.toggleMute()
  }}
  {...props}
>
  {@render children?.(state)}
</Trigger>
