<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { chat } from '@guillaumecatel/recipes/components/chat'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSide } from './context'

  /** Sender, messages and meta of a group. */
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

  const slots = chat({ side: useSide() })
</script>

<svelte:element
  data-component="Chat.Content"
  this={as}
  bind:this={ref}
  class={cx(slots.content(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
