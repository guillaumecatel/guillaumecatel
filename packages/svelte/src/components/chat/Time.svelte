<script lang="ts">
  import type { HTMLTimeAttributes } from 'svelte/elements'

  import { chat } from '@guillaumecatel/recipes/components/chat'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /** When a message was sent: the time shown, the exact one in `datetime`. */
  interface Props extends HTMLTimeAttributes {
    ref?: HTMLTimeElement | null
    /** Machine-readable date (ISO 8601). */
    datetime: string
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<time
  data-component="Chat.Time"
  bind:this={ref}
  class={cx(chat().time(), className)}
  {...props}
>
  {@render children?.()}
</time>
