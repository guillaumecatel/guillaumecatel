<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { comment } from '@guillaumecatel/recipes/components/comment'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /** Header, body, actions and replies of a comment. */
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
</script>

<svelte:element
  data-component="Comment.Content"
  this={as}
  bind:this={ref}
  class={cx(comment().content(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
