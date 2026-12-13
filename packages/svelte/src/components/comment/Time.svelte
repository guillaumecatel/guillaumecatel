<script lang="ts">
  import type { HTMLTimeAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /**
   * When the comment was posted. Show a relative time ("2 h ago") and give
   * the exact one in `datetime` (and in `title`, for a mouse).
   */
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
  data-component="Comment.Time"
  bind:this={ref}
  class={cx(styles().time(), className)}
  {...props}
>
  {@render children?.()}
</time>
