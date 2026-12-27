<script lang="ts">
  import type { HTMLLiAttributes } from 'svelte/elements'

  import { list } from '@guillaumecatel/recipes/components/list'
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
  data-component="List.Item"
  bind:this={ref}
  class={cx(list().item(), className)}
  {...props}
>
  {@render children?.()}
</li>
