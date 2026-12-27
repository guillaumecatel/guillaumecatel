<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements'

  import { breadcrumb } from '@guillaumecatel/recipes/components/breadcrumb'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAnchorAttributes {
    ref?: HTMLAnchorElement | null
    href: string
  }

  let {
    ref = $bindable(null),
    href,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(breadcrumb().link(), className))
</script>

<a
  data-component="Breadcrumb.Link"
  bind:this={ref}
  {href}
  class={classes}
  {...props}
>
  {@render children?.()}
</a>
