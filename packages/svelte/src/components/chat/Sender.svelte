<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useSide } from './context'
  import { styles } from './styles'

  /** Name of the sender, above the messages of the group. Give outgoing groups one too ("You", visually hidden): the side is not read out. */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'span'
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
  data-component="Chat.Sender"
  this={as}
  bind:this={ref}
  class={cx(slots.sender(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
