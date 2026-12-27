<script lang="ts">
  import type { HTMLTableAttributes } from 'svelte/elements'

  import { table } from '@guillaumecatel/recipes/components/table'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLTableAttributes,
      Pick<VariantProps<typeof table>, 'spaced'> {
    ref?: HTMLTableElement | null
  }

  let {
    ref = $bindable(null),
    spaced,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(table({ spaced }).root(), className))
</script>

<table
  data-component="Table.Root"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</table>
