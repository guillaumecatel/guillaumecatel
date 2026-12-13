<script lang="ts">
  import type { HTMLTableAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends HTMLTableAttributes,
      Pick<VariantProps<typeof styles>, 'spaced'> {
    ref?: HTMLTableElement | null
  }

  let {
    ref = $bindable(null),
    spaced,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles({ spaced }).root(), className))
</script>

<table
  data-component="Table.Root"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</table>
