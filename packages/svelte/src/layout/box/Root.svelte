<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import * as layout from '../../recipes/layout'
  import {
    joinStyle,
    type LayoutElement,
    type Space,
    space,
  } from '../../utils/layout'
  import {
    mergeVariables,
    overrideAxis,
    type Responsive,
    responsiveVariable,
  } from '../../utils/responsive'
  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      VariantProps<typeof styles> {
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
    styles({ surface, border, container, grow }),
    variables.classes,
    className,
  )}
  style={joinStyle(variables.style, style)}
  {...props}
>
  {@render children?.()}
</svelte:element>
