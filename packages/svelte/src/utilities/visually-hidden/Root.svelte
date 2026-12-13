<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element: a heading keeps the document outline complete. */
    as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  }

  let {
    ref = $bindable(null),
    as = 'span',
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<svelte:element
  data-component="VisuallyHidden.Root"
  this={as}
  bind:this={ref}
  class={cx(styles(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
