<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { pageHeader } from '@guillaumecatel/recipes/components/page-header'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'header' | 'div' | 'section'
  }

  let {
    ref = $bindable(null),
    as = 'header',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(pageHeader().root(), className))
</script>

<!-- The root is the container; the layout inside it follows its width. -->
<svelte:element
  data-component="PageHeader.Root"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  <div class={pageHeader().layout()}>
    {@render children?.()}
  </div>
</svelte:element>
