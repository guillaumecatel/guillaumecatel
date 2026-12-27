<script lang="ts">
  import type { HTMLFormAttributes } from 'svelte/elements'

  import { comment } from '@guillaumecatel/recipes/components/comment'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /**
   * Form to write a comment or a reply: a field and its `ComposerActions`.
   * Ctrl or ⌘ + Enter in its text area sends it. Name it (`aria-label`:
   * "Reply to Jane").
   */
  interface Props extends HTMLFormAttributes {
    ref?: HTMLFormElement | null
  }

  let {
    ref = $bindable(null),
    onkeydown,
    children,
    class: className,
    ...props
  }: Props = $props()

  const sendOnShortcut = (event: KeyboardEvent) => {
    if (
      event.key === 'Enter' &&
      (event.metaKey || event.ctrlKey) &&
      event.target instanceof HTMLTextAreaElement
    ) {
      event.preventDefault()
      ref?.requestSubmit()
    }
  }
</script>

<form
  data-component="Comment.Composer"
  bind:this={ref}
  class={cx(comment().composer(), className)}
  onkeydown={(event) => {
    onkeydown?.(event)
    if (!event.defaultPrevented) sendOnShortcut(event)
  }}
  {...props}
>
  {@render children?.()}
</form>
