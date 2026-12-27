<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { emptyState } from '@guillaumecatel/recipes/components/empty-state'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  }

  let {
    ref = $bindable(null),
    as = 'h2',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(emptyState().title(), className))
</script>

<svelte:element
  data-component="EmptyState.Title"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
