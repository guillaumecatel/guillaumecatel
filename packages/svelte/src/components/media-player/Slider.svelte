<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { mediaPlayer } from '@guillaumecatel/recipes/components/media-player'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMediaPlayer } from './context'

  /**
   * Internal: the horizontal slider of the `Seek` and `Volume` parts (ARIA
   * slider pattern). Dragged with the pointer, moved by the arrows (by
   * `step`), Page Up and Page Down (by `pageStep`), Home and End; mirrored
   * in right-to-left languages.
   */
  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    ref?: HTMLDivElement | null
    /** Slot of its width: `seek` or `volume`. */
    width: 'seek' | 'volume'
    value: number
    max: number
    step: number
    pageStep: number
    label: string
    valueText: string
    disabled?: boolean
    /** Ranges loaded, from 0 to `max`. */
    ranges?: { start: number; end: number }[]
    /** Called with the new value. */
    onchange: (value: number) => void
    /** Called when a drag starts and ends. */
    onscrub?: (dragging: boolean) => void
  }

  let {
    ref = $bindable(null),
    width,
    value,
    max,
    step,
    pageStep,
    label,
    valueText,
    disabled = false,
    ranges = [],
    onchange,
    onscrub,
    class: className,
    ...props
  }: Props = $props()

  const player = useMediaPlayer()
  const slots = $derived(
    mediaPlayer({ variant: player.variant, size: player.size }),
  )

  let dragging = $state(false)
  let track = $state<HTMLDivElement | null>(null)

  const clamp = (next: number) => Math.min(max, Math.max(0, next))
  const percent = (amount: number) =>
    max > 0 ? `${(clamp(amount) / max) * 100}%` : '0%'

  const isRtl = () => ref != null && getComputedStyle(ref).direction === 'rtl'

  /** The value under the pointer. */
  const valueAt = (clientX: number) => {
    if (!track) return value
    const rect = track.getBoundingClientRect()
    const ratio = (clientX - rect.left) / rect.width
    return clamp((isRtl() ? 1 - ratio : ratio) * max)
  }

  const setDragging = (next: boolean) => {
    dragging = next
    onscrub?.(next)
  }

  const handlePointerDown = (event: PointerEvent) => {
    if (disabled || event.button !== 0) return
    ref?.setPointerCapture(event.pointerId)
    ref?.focus()
    setDragging(true)
    onchange(valueAt(event.clientX))
    event.preventDefault()
  }

  const handlePointerMove = (event: PointerEvent) => {
    if (dragging) onchange(valueAt(event.clientX))
  }

  const handlePointerUp = (event: PointerEvent) => {
    if (!dragging) return
    ref?.releasePointerCapture(event.pointerId)
    setDragging(false)
  }

  const handleKeydown = (event: KeyboardEvent) => {
    if (disabled) return
    const forward = isRtl() ? -1 : 1
    const deltas: Record<string, number> = {
      ArrowRight: step * forward,
      ArrowLeft: -step * forward,
      ArrowUp: step,
      ArrowDown: -step,
      PageUp: pageStep,
      PageDown: -pageStep,
    }
    let next: number | undefined
    if (event.key in deltas) next = value + (deltas[event.key] ?? 0)
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = max
    if (next === undefined) return
    event.preventDefault()
    onchange(clamp(next))
  }
</script>

<div
  data-component="MediaPlayer.Slider"
  bind:this={ref}
  role="slider"
  tabindex={disabled ? -1 : 0}
  aria-label={label}
  aria-valuemin={0}
  aria-valuemax={max}
  aria-valuenow={clamp(value)}
  aria-valuetext={valueText}
  aria-orientation="horizontal"
  aria-disabled={disabled || undefined}
  data-dragging={dragging ? '' : undefined}
  class={cx(slots.slider(), slots[width](), className)}
  onpointerdown={handlePointerDown}
  onpointermove={handlePointerMove}
  onpointerup={handlePointerUp}
  onpointercancel={handlePointerUp}
  onkeydown={handleKeydown}
  {...props}
>
  <div
    data-part="track"
    bind:this={track}
    class={slots.track()}
  >
    {#each ranges as range, index (index)}
      <div
        data-part="buffered"
        class={slots.buffered()}
        style:inset-inline-start={percent(range.start)}
        style:width={percent(range.end - range.start)}
      ></div>
    {/each}
    <div
      data-part="range"
      class={slots.range()}
      style:width={percent(value)}
    ></div>
  </div>
  <div
    data-part="thumb"
    class={slots.thumb()}
    style:inset-inline-start={percent(value)}
  ></div>
</div>
