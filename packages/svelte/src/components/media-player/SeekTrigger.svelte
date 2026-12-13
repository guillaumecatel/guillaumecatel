<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import { useMediaPlayer } from './context'
  import Trigger from './Trigger.svelte'

  /**
   * Skips `offset` seconds: back when negative. Its icon is the same in
   * right-to-left languages, like the timeline.
   */
  interface Props extends Omit<HTMLButtonAttributes, 'children'> {
    ref?: HTMLButtonElement | null
    /** Seconds to skip, negative to go back. */
    offset: number
    /** The icon, given the offset. */
    children?: Snippet<[{ offset: number }]>
  }

  let {
    ref = $bindable(null),
    offset,
    children,
    onclick,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const label = $derived(
    offset < 0
      ? player.t.seekBackward(Math.abs(offset))
      : player.t.seekForward(offset),
  )
</script>

<Trigger
  data-component="MediaPlayer.SeekTrigger"
  bind:ref
  hideIn="sm"
  {label}
  disabled={!player.seekable}
  onclick={(event) => {
    onclick?.(event)
    if (!event.defaultPrevented) player.seekBy(offset)
  }}
  {...props}
>
  {@render children?.({ offset })}
</Trigger>
