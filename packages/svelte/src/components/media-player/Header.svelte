<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useMediaPlayer } from './context'
  import { styles } from './styles'

  /** What plays: its `Artwork` and its `Info`. Over the top of the video in the `overlay` variant, hidden with the controls. */
  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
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

<div
  data-component="MediaPlayer.Header"
  bind:this={ref}
  class={cx(slots.header(), className)}
  {...props}
>
  {@render children?.()}
</div>
