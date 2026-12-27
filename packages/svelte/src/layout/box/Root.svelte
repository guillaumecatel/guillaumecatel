<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { box } from '@guillaumecatel/recipes/layout/box'
  import {
    joinStyle,
    type LayoutElement,
    type Space,
    space,
  } from '@guillaumecatel/recipes/lib/layout'
  import {
    mergeVariables,
    overrideAxis,
    type Responsive,
    responsiveVariable,
  } from '@guillaumecatel/recipes/lib/responsive'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'
  import * as layout from '@guillaumecatel/recipes/shared/layout'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      VariantProps<typeof box> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: LayoutElement
    /** Padding on every side (`space.*` tokens). */
    padding?: Responsive<Space>
    /** Inline padding (start and end), over `padding`. */
    paddingX?: Responsive<Space>
    /** Block padding (top and bottom), over `padding`. */
    paddingY?: Responsive<Space>
  }

  let {
    ref = $bindable(null),
    as = 'div',
    padding,
    paddingX,
    paddingY,
    surface,
    border,
    container,
    grow,
    children,
    class: className,
    style,
    ...props
  }: Props = $props()

  // Padding goes through the two axes, so an axis wins over `padding` at every
  // breakpoint (a `lg:` padding class would otherwise beat an `md:` axis one).
  const variables = $derived(
    mergeVariables(
      responsiveVariable(
        overrideAxis(padding, paddingX),
        '--layout-padding-x',
        layout.paddingX,
        space,
      ),
      responsiveVariable(
        overrideAxis(padding, paddingY),
        '--layout-padding-y',
        layout.paddingY,
        space,
      ),
    ),
  )
</script>

<svelte:element
  data-component="Box.Root"
  this={as}
  bind:this={ref}
  class={cx(
    box({ surface, border, container, grow }),
    variables.classes,
    className,
  )}
  style={joinStyle(variables.style, style)}
  {...props}
>
  {@render children?.()}
</svelte:element>
