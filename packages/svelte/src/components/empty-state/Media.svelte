<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { emptyState } from '@guillaumecatel/recipes/components/empty-state'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(emptyState().media(), className))
</script>

<div
  data-component="EmptyState.Media"
  bind:this={ref}
  class={classes}
  aria-hidden="true"
  {...props}
>
  {@render children?.()}
</div>
