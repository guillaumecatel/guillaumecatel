<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { mediaPlayer } from '@guillaumecatel/recipes/components/media-player'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMediaPlayer } from './context'

  /** A line under the title: the artist, the show, the episode. */
  interface Props extends HTMLAttributes<HTMLParagraphElement> {
    ref?: HTMLParagraphElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const slots = $derived(
    mediaPlayer({ variant: player.variant, size: player.size }),
  )
</script>

<p
  data-component="MediaPlayer.Description"
  bind:this={ref}
  class={cx(slots.description(), className)}
  {...props}
>
  {@render children?.()}
</p>
