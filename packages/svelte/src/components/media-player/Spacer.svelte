<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useMediaPlayer } from './context'
  import { styles } from './styles'

  /** Pushes the controls after it to the end of their row. */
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
  data-component="MediaPlayer.Spacer"
  bind:this={ref}
  class={cx(slots.spacer(), className)}
  {...props}
>
  {@render children?.()}
</div>
