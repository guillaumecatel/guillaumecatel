<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { chat } from '@guillaumecatel/recipes/components/chat'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /** Avatar of the sender, next to the last message of the group. */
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
  data-component="Chat.Avatar"
  this={as}
  bind:this={ref}
  class={cx(slots.avatar(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
