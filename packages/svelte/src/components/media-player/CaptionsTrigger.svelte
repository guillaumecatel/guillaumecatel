<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import { useMediaPlayer } from './context'
  import Trigger from './Trigger.svelte'

  /** Shows and hides the captions (pressed while shown); rendered only when the media has a track of captions. */
  interface Props extends Omit<HTMLButtonAttributes, 'children'> {
    ref?: HTMLButtonElement | null
    /** The icon, given the state. */
    children?: Snippet<[{ captions: boolean }]>
  }

  let { ref = $bindable(null), children, onclick, ...props }: Props = $props()

  const player = useMediaPlayer()
  const state = $derived({ captions: player.captions })
</script>

{#if player.track}
  <Trigger
    data-component="MediaPlayer.CaptionsTrigger"
    bind:ref
    label={player.t.captions}
    aria-pressed={player.captions}
    onclick={(event) => {
      onclick?.(event)
      if (!event.defaultPrevented) player.toggleCaptions()
    }}
    {...props}
  >
    {@render children?.(state)}
  </Trigger>
{/if}
