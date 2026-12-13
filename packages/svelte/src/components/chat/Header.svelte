<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /** Who the conversation is with: avatar, name, presence, actions. */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'header'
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
  data-component="Chat.Header"
  this={as}
  bind:this={ref}
  class={cx(slots.header(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
