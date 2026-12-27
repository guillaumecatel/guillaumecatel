<script lang="ts">
  import { untrack } from 'svelte'
  import type { HTMLAttributes } from 'svelte/elements'

  import { chat } from '@guillaumecatel/recipes/components/chat'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /**
   * The messages, in a `log` live region: screen readers announce the new
   * ones. It scrolls, from the keyboard too (it takes the focus), and follows
   * the new messages while it is scrolled to its end. Name it (`aria-label`).
   */
  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
    /** Scrolls to the new messages when the log is at its end. */
    follow?: boolean
    /** Whether the log is scrolled to its end (to show a "New messages" button). */
    atEnd?: boolean
  }

  let {
    ref = $bindable(null),
    follow = true,
    atEnd = $bindable(true),
    children,
    class: className,
    ...props
  }: Props = $props()

  /**
   * A scrolling region takes the focus, so the keyboard scrolls it (WCAG
   * 2.1.1, axe `scrollable-region-focusable`), although a log is not a widget.
   */
  const scrollable = { tabindex: 0 }

  /** Distance from the end, in pixels, still counted as the end. */
  const SLACK = 48

  /** Scrolls to the last message. */
  export function scrollToEnd() {
    if (ref) ref.scrollTop = ref.scrollHeight
  }

  // Runs once the log is mounted. It only writes `atEnd` and reads `follow`
  // in its callbacks: reading them here would run it again on every scroll,
  // and scroll the log back to its end.
  $effect(() => {
    const log = ref
    if (!log) return
    /** Whether the log was at its end before the last change. */
    let stick = true
    const measure = () => {
      stick = log.scrollHeight - log.scrollTop - log.clientHeight <= SLACK
      atEnd = stick
    }
    if (untrack(() => follow)) log.scrollTop = log.scrollHeight
    measure()
    const observer = new MutationObserver(() => {
      if (follow && stick) log.scrollTop = log.scrollHeight
      measure()
    })
    observer.observe(log, {
      childList: true,
      subtree: true,
      characterData: true,
    })
    log.addEventListener('scroll', measure, { passive: true })
    return () => {
      observer.disconnect()
      log.removeEventListener('scroll', measure)
    }
  })
</script>

<div
  data-component="Chat.Log"
  bind:this={ref}
  role="log"
  aria-live="polite"
  aria-relevant="additions"
  {...scrollable}
  class={cx(chat().log(), className)}
  {...props}
>
  {@render children?.()}
</div>
