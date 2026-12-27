<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import {
    hideBelow,
    mediaPlayer,
  } from '@guillaumecatel/recipes/components/media-player'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMediaPlayer } from './context'

  /**
   * Internal: the button of every trigger, labelled for assistive
   * technologies; its icon (children) is hidden from them.
   */
  interface Props extends HTMLButtonAttributes {
    ref?: HTMLButtonElement | null
    label: string
    /** Hidden in a player narrower than this container size. */
    hideIn?: keyof typeof hideBelow
  }

  let {
    ref = $bindable(null),
    label,
    hideIn,
    children,
    class: className,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const slots = $derived(
    mediaPlayer({ variant: player.variant, size: player.size }),
  )
</script>

<button
  data-component="MediaPlayer.Trigger"
  bind:this={ref}
  type="button"
  aria-label={label}
  class={cx(slots.trigger(), hideIn && hideBelow[hideIn], className)}
  {...props}
>
  {@render children?.()}
</button>
