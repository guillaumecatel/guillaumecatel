<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { comment } from '@guillaumecatel/recipes/components/comment'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCommentContext } from './context'

  /** Name of the author, which names the comment for assistive technologies. */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element: a heading lets screen reader users jump from comment to comment. */
    as?: 'span' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  }

  let {
    ref = $bindable(null),
    as = 'span',
    children,
    class: className,
    ...props
  }: Props = $props()

  const context = useCommentContext()
</script>

<svelte:element
  data-component="Comment.Author"
  this={as}
  bind:this={ref}
  id={context?.authorId}
  class={cx(comment().author(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
