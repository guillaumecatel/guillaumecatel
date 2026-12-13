<script lang="ts">
  import type { HTMLTimeAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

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
  class={cx(styles().time(), className)}
  {...props}
>
  {@render children?.()}
</time>
