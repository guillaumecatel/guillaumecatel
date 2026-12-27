<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { container } from '@guillaumecatel/recipes/layout/container'
  import type { LayoutElement } from '@guillaumecatel/recipes/lib/layout'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      VariantProps<typeof container> {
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
  class={cx(container({ width, gutter }), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
