<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { table } from '@guillaumecatel/recipes/components/table'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLTableRowElement>,
      Pick<VariantProps<typeof table>, 'interactive' | 'current'> {
    ref?: HTMLTableRowElement | null
  }

  let {
    ref = $bindable(null),
    interactive,
    current,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(table({ interactive, current }).row(), className))
</script>

<tr
  data-component="Table.Row"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</tr>
