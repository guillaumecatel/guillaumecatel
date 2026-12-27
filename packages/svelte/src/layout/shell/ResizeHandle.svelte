<script lang="ts">
  import { shell } from '@guillaumecatel/recipes/layout/shell'

  /**
   * The handle of a resizable part (a window splitter, WAI-ARIA APG), on one
   * edge of it: dragged with the pointer, or moved with the keyboard (arrows,
   * Shift for larger steps, Home collapses, End widens, Enter toggles, a
   * double click too). Sizes are in rem; below `minSize` the part snaps to
   * `collapsedSize` or back to `minSize`.
   */
  interface Props {
    /** The part it resizes. */
    target: HTMLElement | null
    /** Edge of the part the handle sits on: `top` resizes its height. */
    edge: 'start' | 'end' | 'top'
    size?: number
    minSize: number
    maxSize: number
    collapsedSize: number
    label?: string
  }

  let {
    target,
    edge,
    size = $bindable(),
    minSize,
    maxSize,
    collapsedSize,
    label,
  }: Props = $props()

  const slots = $derived(shell({ edge }))
  const height = $derived(edge === 'top')

  let dragging = $state(false)
  /** Size before the last collapse, restored by Enter. */
  let expandedSize: number | undefined
  /** Size of the token, measured once mounted, for `aria-valuenow`. */
  let tokenSize = $state<number>()

  const rem = () =>
    Number.parseFloat(getComputedStyle(document.documentElement).fontSize)

  $effect(() => {
    if (target && size === undefined) tokenSize = currentSize()
  })

  /** The rendered size, in rem: the token until the user resizes. */
  function currentSize(): number {
    if (size !== undefined) return size
    if (!target) return minSize
    const box = target.getBoundingClientRect()
    return (height ? box.height : box.width) / rem() - borders()
  }

  /**
   * Borders along the axis, in rem, of a part whose size leaves them out
   * (`box-content`: a sidebar), so a size read back sizes it the same.
   */
  function borders(): number {
    if (!target) return 0
    const style = getComputedStyle(target)
    if (style.boxSizing !== 'content-box') return 0
    const [before, after] = height
      ? [style.borderTopWidth, style.borderBottomWidth]
      : [style.borderLeftWidth, style.borderRightWidth]
    return (Number.parseFloat(before) + Number.parseFloat(after)) / rem()
  }

  /** Sets a size; below `minSize`, it snaps to collapsed or to `minSize`. */
  function resize(next: number) {
    const current = currentSize()
    if (current > collapsedSize) expandedSize = current
    let value = Math.min(next, maxSize)
    if (value < minSize) {
      value = value < (minSize + collapsedSize) / 2 ? collapsedSize : minSize
    }
    size = Math.max(collapsedSize, Math.round(value * 4) / 4)
  }

  function toggleCollapsed() {
    const current = currentSize()
    if (current > collapsedSize) {
      expandedSize = current
      size = collapsedSize
    } else {
      size = expandedSize ?? Math.max(minSize, collapsedSize)
    }
  }

  const rtl = () => !!target && getComputedStyle(target).direction === 'rtl'

  function onpointerdown(event: PointerEvent) {
    if (event.button !== 0 || !target) return
    // Without it, Chromium may start a native drag and cancel the pointer.
    event.preventDefault()
    const handle = event.currentTarget as HTMLElement
    handle.focus()
    handle.setPointerCapture(event.pointerId)
    dragging = true
  }

  function onpointermove(event: PointerEvent) {
    if (!dragging || !target) return
    const box = target.getBoundingClientRect()
    // Distance from the edge facing the handle to the pointer.
    const towardEnd = (edge === 'end') !== rtl()
    const pixels =
      edge === 'top'
        ? box.bottom - event.clientY
        : towardEnd
          ? event.clientX - box.left
          : box.right - event.clientX
    resize(pixels / rem())
  }

  function onpointerup() {
    dragging = false
  }

  function onkeydown(event: KeyboardEvent) {
    const step = event.shiftKey ? 4 : 1
    // The arrow that moves the handle away from the part grows it.
    const towardEnd = (edge === 'end') !== rtl()
    const [grow, shrink] =
      edge === 'top'
        ? ['ArrowUp', 'ArrowDown']
        : towardEnd
          ? ['ArrowRight', 'ArrowLeft']
          : ['ArrowLeft', 'ArrowRight']
    const actions: Record<string, () => void> = {
      // From collapsed, growing expands to the smallest expanded size.
      [grow]: () => {
        const current = currentSize()
        resize(current <= collapsedSize ? minSize : current + step)
      },
      [shrink]: () => resize(currentSize() - step),
      Home: () => resize(collapsedSize),
      End: () => resize(maxSize),
      Enter: toggleCollapsed,
    }
    const action = actions[event.key]
    if (!action) return
    event.preventDefault()
    action()
  }
</script>

<!-- A window splitter (WAI-ARIA APG): a focusable separator is a widget,
     its value is the size in rem. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<!-- biome-ignore lint/a11y/useSemanticElements: an <hr> cannot take focus nor a value. -->
<div
  data-component="Shell.ResizeHandle"
  role="separator"
  tabindex="0"
  aria-label={label}
  aria-orientation={height ? 'horizontal' : 'vertical'}
  aria-valuenow={Math.round(size ?? tokenSize ?? minSize)}
  aria-valuemin={collapsedSize}
  aria-valuemax={maxSize}
  data-dragging={dragging ? '' : undefined}
  class={slots.resizeHandle()}
  {onpointerdown}
  {onpointermove}
  {onpointerup}
  onpointercancel={onpointerup}
  ondblclick={toggleCollapsed}
  {onkeydown}
></div>
