<script lang="ts">
  import type { HTMLThAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends Omit<HTMLThAttributes, 'align'>,
      Pick<
        VariantProps<typeof styles>,
        'align' | 'fit' | 'hideBelow' | 'truncate'
      > {
    ref?: HTMLTableCellElement | null
  }

  let {
    ref = $bindable(null),
    align,
    fit,
    hideBelow,
    truncate,
    scope = 'col',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(
    cx(styles({ align, fit, hideBelow, truncate }).headerCell(), className),
  )
</script>

<th
  data-component="Table.HeaderCell"
  bind:this={ref}
  class={classes}
  {scope}
  {...props}
>
  {@render children?.()}
</th>
