<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { pageHeader } from '@guillaumecatel/recipes/components/page-header'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'figure'
  }

  let {
    ref = $bindable(null),
    as = 'div',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(pageHeader().media(), className))
</script>

<svelte:element
  data-component="PageHeader.Media"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
