<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { table } from '@guillaumecatel/recipes/components/table'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLTableSectionElement> {
    ref?: HTMLTableSectionElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(table().header(), className))
</script>

<thead
  data-component="Table.Header"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</thead>
