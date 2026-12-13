<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /**
   * Content over the thumbnail of `Media` (a play button over a cover), on
   * the media scrim. A `button` with `as="button"`. Hidden until `visible`
   * or focused with the keyboard; always shown on touch screens.
   */
  interface Props
    extends HTMLButtonAttributes,
      Pick<VariantProps<typeof styles>, 'shape' | 'visible'> {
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
    cx(styles({ shape, visible }).mediaOverlay(), className),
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
