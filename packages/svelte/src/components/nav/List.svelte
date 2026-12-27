<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { nav } from '@guillaumecatel/recipes/components/nav'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLUListElement>,
      VariantProps<typeof nav> {
    ref?: HTMLUListElement | null
  }

  let {
    ref = $bindable(null),
    layout,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<ul
  data-component="Nav.List"
  bind:this={ref}
  class={cx(nav({ layout }).list(), className)}
  {...props}
>
  {@render children?.()}
</ul>
