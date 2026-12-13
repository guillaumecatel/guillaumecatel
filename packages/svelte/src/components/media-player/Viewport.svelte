<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useMediaPlayer } from './context'
  import { styles } from './styles'

  /**
   * Frame of the `Video` and its `Captions`. A click plays or pauses, a
   * double click toggles the full screen: shortcuts for the pointer, the
   * controls doing the same for every one.
   */
  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    onclick,
    ondblclick,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const slots = $derived(styles({ variant: player.variant, size: player.size }))
</script>

<!-- biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: a pointer shortcut; the triggers and the keyboard shortcuts do the same. -->
<div
  data-component="MediaPlayer.Viewport"
  bind:this={ref}
  class={cx(slots.viewport(), className)}
  onclick={(event) => {
    onclick?.(event)
    if (!event.defaultPrevented) player.toggle()
  }}
  ondblclick={(event) => {
    ondblclick?.(event)
    if (!event.defaultPrevented && player.fullscreenSupported) {
      player.toggleFullscreen()
    }
  }}
  {...props}
>
  {@render children?.()}
</div>
