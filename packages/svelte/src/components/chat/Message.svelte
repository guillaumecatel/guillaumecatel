<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { chat } from '@guillaumecatel/recipes/components/chat'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSide } from './context'

  /** A message: a bubble on the side of its group. */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'p'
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
  data-component="Chat.Message"
  this={as}
  bind:this={ref}
  data-message
  class={cx(slots.message(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
