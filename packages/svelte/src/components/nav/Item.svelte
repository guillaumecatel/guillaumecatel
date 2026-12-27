<script lang="ts">
  import type { HTMLLiAttributes } from 'svelte/elements'

  import { nav } from '@guillaumecatel/recipes/components/nav'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLLiAttributes {
    ref?: HTMLLIElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<li
  data-component="Nav.Item"
  bind:this={ref}
  class={cx(nav().item(), className)}
  {...props}
>
  {@render children?.()}
</li>
