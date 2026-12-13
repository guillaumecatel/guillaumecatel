<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      Pick<VariantProps<typeof styles>, 'captionHidden'> {
    ref?: HTMLElement | null
  }

  let {
    ref = $bindable(null),
    captionHidden,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles({ captionHidden }).caption(), className))
</script>

<caption
  data-component="Table.Caption"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</caption>
