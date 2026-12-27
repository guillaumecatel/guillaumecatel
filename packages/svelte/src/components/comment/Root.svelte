<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { comment } from '@guillaumecatel/recipes/components/comment'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setCommentContext } from './context'

  /**
   * A comment: an item of its list, holding an `article` named by its
   * `Author`. Its replies (`Replies`) nest in it.
   */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Item of a `Thread` or `Replies` (`li`), or a comment on its own (`div`). */
    as?: 'li' | 'div'
    /** Sets the comment apart: the target of a link, a reply just posted. */
    highlighted?: boolean
  }

  let {
    ref = $bindable(null),
    as = 'li',
    highlighted = false,
    children,
    class: className,
    ...props
  }: Props = $props()

  const uid = $props.id()
  const authorId = `${uid}-author`
  setCommentContext({ authorId })

  const slots = $derived(comment({ highlighted }))
</script>

<svelte:element
  this={as}
  class={slots.item()}
>
  <article
    data-component="Comment.Root"
    bind:this={ref}
    aria-labelledby={authorId}
    data-highlighted={highlighted ? '' : undefined}
    class={cx(slots.root(), className)}
    {...props}
  >
    {@render children?.()}
  </article>
</svelte:element>
