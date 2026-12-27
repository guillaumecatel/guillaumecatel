<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { section } from '@guillaumecatel/recipes/components/section'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'header'
  }

  let {
    ref = $bindable(null),
    as = 'div',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(section().header(), className))
</script>

<svelte:element
  data-component="Section.Header"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
