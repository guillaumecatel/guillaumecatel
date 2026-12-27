<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { cx } from '@guillaumecatel/recipes/lib/variants'
  import { visuallyHidden } from '@guillaumecatel/recipes/utilities/visually-hidden'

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
  class={cx(visuallyHidden(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
