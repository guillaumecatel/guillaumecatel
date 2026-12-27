<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { breadcrumb } from '@guillaumecatel/recipes/components/breadcrumb'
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

  const classes = $derived(cx(breadcrumb().page(), className))
</script>

<span
  data-component="Breadcrumb.Page"
  bind:this={ref}
  class={classes}
  aria-current="page"
  {...props}
>
  {@render children?.()}
</span>
