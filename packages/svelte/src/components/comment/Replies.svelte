<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { comment } from '@guillaumecatel/recipes/components/comment'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /** The replies to a comment, tied to it by a line. Put it in the `Content` of the comment, and label it (`aria-label`: "Replies to Jane"). */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'ul' | 'ol'
  }

  let {
    ref = $bindable(null),
    as = 'ul',
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<svelte:element
  data-component="Comment.Replies"
  this={as}
  bind:this={ref}
  class={cx(comment().replies(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
