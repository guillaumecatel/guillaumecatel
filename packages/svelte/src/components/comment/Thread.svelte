<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { comment } from '@guillaumecatel/recipes/components/comment'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /** A list of comments: the comments of a page, under a post. */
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
  data-component="Comment.Thread"
  this={as}
  bind:this={ref}
  class={cx(comment().thread(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
