<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { table } from '@guillaumecatel/recipes/components/table'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      Pick<VariantProps<typeof table>, 'captionHidden'> {
    ref?: HTMLElement | null
  }

  let {
    ref = $bindable(null),
    captionHidden,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(table({ captionHidden }).caption(), className))
</script>

<caption
  data-component="Table.Caption"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</caption>
