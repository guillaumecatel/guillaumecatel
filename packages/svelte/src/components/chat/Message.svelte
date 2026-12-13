<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useSide } from './context'
  import { styles } from './styles'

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

  const slots = styles({ side: useSide() })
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
