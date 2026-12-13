<script lang="ts">
  import type { HTMLFormAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /**
   * Form to write a message: a field and its buttons (attach, send). Enter in
   * its text area sends it and Shift + Enter breaks the line (but while an
   * input method composes a character). Name it (`aria-label`).
   */
  interface Props extends HTMLFormAttributes {
    ref?: HTMLFormElement | null
    /** Enter sends the message; when false, Ctrl or ⌘ + Enter does. */
    sendOnEnter?: boolean
  }

  let {
    ref = $bindable(null),
    sendOnEnter = true,
    onkeydown,
    children,
    class: className,
    ...props
  }: Props = $props()

  const sendOnKey = (event: KeyboardEvent) => {
    if (
      event.key !== 'Enter' ||
      event.isComposing ||
      !(event.target instanceof HTMLTextAreaElement)
    ) {
      return
    }
    const shortcut = event.metaKey || event.ctrlKey
    if (sendOnEnter ? !event.shiftKey : shortcut) {
      event.preventDefault()
      ref?.requestSubmit()
    }
  }
</script>

<form
  data-component="Chat.Composer"
  bind:this={ref}
  class={cx(styles().composer(), className)}
  onkeydown={(event) => {
    onkeydown?.(event)
    if (!event.defaultPrevented) sendOnKey(event)
  }}
  {...props}
>
  {@render children?.()}
</form>
