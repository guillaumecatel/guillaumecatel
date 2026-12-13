<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /** Frame of a conversation: `Header`, `Log` and `Composer`. Give it a height: the log scrolls inside. */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'section'
  }

  let {
    ref = $bindable(null),
    as = 'div',
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()
</script>

<svelte:element
  data-component="Chat.Root"
  this={as}
  bind:this={ref}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
