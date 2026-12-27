<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import { item } from '@guillaumecatel/recipes/components/item'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  /**
   * Content over the thumbnail of `Media` (a play button over a cover), on
   * the media scrim. A `button` with `as="button"`. Hidden until `visible`
   * or focused with the keyboard; always shown on touch screens.
   */
  interface Props
    extends HTMLButtonAttributes,
      Pick<VariantProps<typeof item>, 'shape' | 'visible'> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'button'
  }

  let {
    ref = $bindable(null),
    as = 'div',
    shape,
    visible,
    type = 'button',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(
    cx(item({ shape, visible }).mediaOverlay(), className),
  )
</script>

<svelte:element
  this={as}
  data-component="Item.MediaOverlay"
  bind:this={ref}
  type={as === 'button' ? type : undefined}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
