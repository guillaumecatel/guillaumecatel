<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import { useMediaPlayer } from './context'
  import Trigger from './Trigger.svelte'

  /** Plays or pauses; its label says which. */
  interface Props extends Omit<HTMLButtonAttributes, 'children'> {
    ref?: HTMLButtonElement | null
    /** The icon, given the state. */
    children?: Snippet<[{ paused: boolean; ended: boolean; waiting: boolean }]>
  }

  let { ref = $bindable(null), children, onclick, ...props }: Props = $props()

  const player = useMediaPlayer()
  const state = $derived({
    paused: player.paused,
    ended: player.ended,
    waiting: player.waiting,
  })
</script>

<Trigger
  data-component="MediaPlayer.PlayTrigger"
  bind:ref
  label={player.paused ? player.t.play : player.t.pause}
  onclick={(event) => {
    onclick?.(event)
    if (!event.defaultPrevented) player.toggle()
  }}
  {...props}
>
  {@render children?.(state)}
</Trigger>
