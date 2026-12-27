<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { appBar } from '@guillaumecatel/recipes/components/app-bar'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element: `h1` when it is the title of the page. */
    as?: 'h1' | 'h2' | 'p'
  }

  let {
    ref = $bindable(null),
    as = 'h1',
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<svelte:element
  this={as}
  data-component="AppBar.Title"
  bind:this={ref}
  class={cx(appBar().title(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
