<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import { useMediaPlayer } from './context'
  import Trigger from './Trigger.svelte'

  /** Enters and leaves the picture in picture; rendered only for a video where the browser supports it. */
  interface Props extends Omit<HTMLButtonAttributes, 'children'> {
    ref?: HTMLButtonElement | null
    /** The icon, given the state. */
    children?: Snippet<[{ pip: boolean }]>
  }

  let { ref = $bindable(null), children, onclick, ...props }: Props = $props()

  const player = useMediaPlayer()
  const state = $derived({ pip: player.pip })
</script>

{#if player.pipSupported}
  <Trigger
    data-component="MediaPlayer.PipTrigger"
    bind:ref
    hideIn="sm"
    label={player.pip ? player.t.exitPip : player.t.enterPip}
    onclick={(event) => {
      onclick?.(event)
      if (!event.defaultPrevented) player.togglePip()
    }}
    {...props}
  >
    {@render children?.(state)}
  </Trigger>
{/if}
