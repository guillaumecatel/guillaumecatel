<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { comment } from '@guillaumecatel/recipes/components/comment'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /** Buttons of the comment: reply, like, report… */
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
  data-component="Comment.Actions"
  this={as}
  bind:this={ref}
  class={cx(comment().actions(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
