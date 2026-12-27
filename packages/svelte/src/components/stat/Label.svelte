<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { stat } from '@guillaumecatel/recipes/components/stat'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element: a heading when the figure has its place in the outline. */
    as?: 'p' | 'h2' | 'h3' | 'h4'
  }

  let {
    ref = $bindable(null),
    as = 'p',
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<svelte:element
  this={as}
  data-component="Stat.Label"
  bind:this={ref}
  class={cx(stat().label(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
