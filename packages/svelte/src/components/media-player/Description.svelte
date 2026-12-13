<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useMediaPlayer } from './context'
  import { styles } from './styles'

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
  const slots = $derived(styles({ variant: player.variant, size: player.size }))
</script>

<p
  data-component="MediaPlayer.Description"
  bind:this={ref}
  class={cx(slots.description(), className)}
  {...props}
>
  {@render children?.()}
</p>
