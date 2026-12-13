<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      Pick<VariantProps<typeof styles>, 'interactive'> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'li' | 'article'
  }

  let {
    ref = $bindable(null),
    as = 'div',
    interactive,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles({ interactive }).root(), className))
</script>

<svelte:element
  data-component="MediaCard.Root"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
