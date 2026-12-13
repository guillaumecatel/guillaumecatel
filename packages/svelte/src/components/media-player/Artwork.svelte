<script lang="ts">
  import type { HTMLImgAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useMediaPlayer } from './context'
  import { styles } from './styles'

  /**
   * The cover of what plays. Decorative by default (`alt=""`): the `Title`
   * already names it.
   */
  interface Props extends HTMLImgAttributes {
    ref?: HTMLImageElement | null
  }

  let {
    ref = $bindable(null),
    alt = '',
    class: className,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const slots = $derived(styles({ variant: player.variant, size: player.size }))
</script>

<img
  data-component="MediaPlayer.Artwork"
  bind:this={ref}
  {alt}
  class={cx(slots.artwork(), className)}
  {...props}
>
