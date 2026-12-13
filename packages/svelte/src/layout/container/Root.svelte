<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import type { LayoutElement } from '../../utils/layout'
  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      VariantProps<typeof styles> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: LayoutElement
  }

  let {
    ref = $bindable(null),
    as = 'div',
    width,
    gutter,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<svelte:element
  data-component="Container.Root"
  this={as}
  bind:this={ref}
  class={cx(styles({ width, gutter }), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
