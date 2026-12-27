<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { item } from '@guillaumecatel/recipes/components/item'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      Pick<VariantProps<typeof item>, 'interactive' | 'current' | 'padding'> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'li' | 'article'
  }

  let {
    ref = $bindable(null),
    as = 'div',
    interactive,
    current,
    padding,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(
    cx(item({ interactive, current, padding }).root(), className),
  )
</script>

<svelte:element
  data-component="Item.Root"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
