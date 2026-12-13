<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { setGroupContext } from './context'
  import { type Side, styles } from './styles'

  /** Consecutive messages of one sender: `Avatar` and `Content`. */
  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
    /** `incoming` (someone else, at the start) or `outgoing` (the user, at the end). */
    side?: Side
  }

  let {
    ref = $bindable(null),
    side = 'incoming',
    children,
    class: className,
    ...props
  }: Props = $props()

  setGroupContext({
    get side() {
      return side
    },
  })
</script>

<div
  data-component="Chat.Group"
  bind:this={ref}
  data-side={side}
  class={cx(styles({ side }).group(), className)}
  {...props}
>
  {@render children?.()}
</div>
