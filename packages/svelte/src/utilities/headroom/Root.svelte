<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { cx } from '@guillaumecatel/recipes/lib/variants'
  import { headroom } from '@guillaumecatel/recipes/utilities/headroom'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'header' | 'nav'
    /** In view, even partly (bindable): `false` once it has scrolled away. */
    visible?: boolean
    /** Stays in view, stuck to the top, whatever the scroll. */
    disabled?: boolean
  }

  let {
    ref = $bindable(null),
    as = 'div',
    visible = $bindable(true),
    disabled = false,
    children,
    class: className,
    onfocusin,
    ...props
  }: Props = $props()

  /**
   * Distance from the top of the viewport, from minus its height (scrolled
   * away) to 0 (in view, stuck to the top).
   */
  let offset = $state(0)
  /** The page is scrolled: a shadow or a border can mark the edge. */
  let scrolled = $state(false)

  /**
   * Keeps it in view while the keyboard focus is inside (a pointer leaves the
   * focus on the last button it clicked, which must not pin it), or while one
   * of its popups (a menu, a listbox) is open: its trigger has
   * `aria-expanded="true"`.
   */
  const isPinned = (element: HTMLElement) =>
    element.querySelector(':focus-visible, [aria-expanded="true"]') !== null

  /**
   * The element that scrolls it: its nearest ancestor that scrolls
   * vertically (`Shell.Main`), or the page.
   */
  const scrollerOf = (element: HTMLElement): HTMLElement | Window => {
    for (let node = element.parentElement; node; node = node.parentElement) {
      const { overflowY } = getComputedStyle(node)
      if (/auto|scroll|overlay/.test(overflowY)) return node
    }
    return window
  }

  $effect(() => {
    if (disabled) {
      offset = 0
      visible = true
      return
    }
    if (!ref) return
    const scroller = scrollerOf(ref)
    // Overscroll (a bounce on touch screens) is not a scroll.
    const scrollY = () =>
      Math.max(
        0,
        scroller instanceof Window ? scroller.scrollY : scroller.scrollTop,
      )
    let last = scrollY()
    let frame = 0

    const update = () => {
      frame = 0
      const y = scrollY()
      const delta = y - last
      last = y
      scrolled = y > 0
      if (!ref || (delta > 0 && isPinned(ref))) return
      // It moves as much as the page: away while it scrolls down, back while
      // it scrolls up, and never further than its height nor below the top.
      offset = Math.min(0, Math.max(-ref.offsetHeight, offset - delta))
      visible = offset > -ref.offsetHeight
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update)
    }

    update()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  })
</script>

<svelte:element
  data-component="Headroom.Root"
  this={as}
  bind:this={ref}
  data-state={visible ? 'visible' : 'hidden'}
  data-scrolled={scrolled || undefined}
  class={cx(headroom(), className)}
  style:top="{offset}px"
  onfocusin={(event: FocusEvent & { currentTarget: HTMLElement }) => {
    // The keyboard reaches it while out of view: bring it back.
    if ((event.target as HTMLElement).matches(':focus-visible')) {
      offset = 0
      visible = true
    }
    onfocusin?.(event)
  }}
  {...props}
>
  {@render children?.()}
</svelte:element>
