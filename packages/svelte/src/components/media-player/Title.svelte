<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { mediaPlayer } from '@guillaumecatel/recipes/components/media-player'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMediaPlayer } from './context'

  /**
   * Title of what plays, which names the player (its region) for assistive
   * technologies. Without it, give the `Root` an `aria-label`.
   */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element: a heading when the player is a section of the page. */
    as?: 'p' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  }

  let {
    ref = $bindable(null),
    as = 'p',
    children,
    class: className,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const slots = $derived(
    mediaPlayer({ variant: player.variant, size: player.size }),
  )
</script>

<svelte:element
  this={as}
  data-component="MediaPlayer.Title"
  bind:this={ref}
  id={player.titleId}
  class={cx(slots.title(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
