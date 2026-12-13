<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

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
  class={cx(styles().thread(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
