<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { item } from '@guillaumecatel/recipes/components/item'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'span' | 'p' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  }

  let {
    ref = $bindable(null),
    as = 'span',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(item().title(), className))
</script>

<svelte:element
  data-component="Item.Title"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
