<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { comment } from '@guillaumecatel/recipes/components/comment'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /** Text of the comment. */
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
</script>

<svelte:element
  data-component="Comment.Body"
  this={as}
  bind:this={ref}
  class={cx(comment().body(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
