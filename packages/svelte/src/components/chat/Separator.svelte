<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { chat } from '@guillaumecatel/recipes/components/chat'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /** A line with a label between the messages: a day ("Today"), "New messages". */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div'
  }

  let {
    ref = $bindable(null),
    as = 'div',
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = chat()
</script>

<svelte:element
  data-component="Chat.Separator"
  this={as}
  bind:this={ref}
  class={cx(slots.separator(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
