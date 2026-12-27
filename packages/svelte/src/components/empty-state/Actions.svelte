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

  const classes = $derived(cx(emptyState().actions(), className))
</script>

<div
  data-component="EmptyState.Actions"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</div>
