<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import { useMediaPlayer } from './context'
  import Trigger from './Trigger.svelte'

  /** Enters and leaves the full screen; rendered only for a video that can go full screen. */
  interface Props extends Omit<HTMLButtonAttributes, 'children'> {
    ref?: HTMLButtonElement | null
    /** The icon, given the state. */
    children?: Snippet<[{ fullscreen: boolean }]>
  }

  let { ref = $bindable(null), children, onclick, ...props }: Props = $props()

  const player = useMediaPlayer()
  const state = $derived({ fullscreen: player.fullscreen })
</script>

{#if player.fullscreenSupported}
  <Trigger
    data-component="MediaPlayer.FullscreenTrigger"
    bind:ref
    label={player.fullscreen
      ? player.t.exitFullscreen
      : player.t.enterFullscreen}
    onclick={(event) => {
      onclick?.(event)
      if (!event.defaultPrevented) player.toggleFullscreen()
    }}
    {...props}
  >
    {@render children?.(state)}
  </Trigger>
{/if}
