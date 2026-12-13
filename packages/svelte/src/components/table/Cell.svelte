<script lang="ts">
  import type { HTMLTdAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends Omit<HTMLTdAttributes, 'align'>,
      Pick<
        VariantProps<typeof styles>,
        'align' | 'fit' | 'numeric' | 'hideBelow' | 'truncate'
      > {
    ref?: HTMLTableCellElement | null
  }

  let {
    ref = $bindable(null),
    align,
    fit,
    numeric,
    hideBelow,
    truncate,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(
    cx(styles({ align, fit, numeric, hideBelow, truncate }).cell(), className),
  )
</script>

<td
  data-component="Table.Cell"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</td>
