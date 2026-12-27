<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { emptyState } from '@guillaumecatel/recipes/components/empty-state'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'p' | 'div'
  }

  let {
    ref = $bindable(null),
    as = 'p',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(emptyState().description(), className))
</script>

<svelte:element
  data-component="EmptyState.Description"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
