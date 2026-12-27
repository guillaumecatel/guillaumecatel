<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { stack } from '@guillaumecatel/recipes/layout/stack'
  import { withBase } from '@guillaumecatel/recipes/lib/defaults'
  import {
    type Align,
    align as alignCss,
    type Direction,
    direction as directionCss,
    type Justify,
    joinStyle,
    justify as justifyCss,
    type LayoutElement,
    type Space,
    space,
  } from '@guillaumecatel/recipes/lib/layout'
  import {
    mergeVariables,
    type Responsive,
    responsiveVariable,
  } from '@guillaumecatel/recipes/lib/responsive'
  import { cx } from '@guillaumecatel/recipes/lib/variants'
  import * as layout from '@guillaumecatel/recipes/shared/layout'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: LayoutElement
    /** Main axis: `column` stacks the items, `row` lines them up. */
    direction?: Responsive<Direction>
    /** Space between the items (`space.*` tokens). */
    gap?: Responsive<Space>
    /** Alignment of the items across the main axis. */
    align?: Responsive<Align>
    /** Distribution of the items along the main axis. */
    justify?: Responsive<Justify>
    /** Items move to a new line when they run out of room. */
    wrap?: boolean
  }

  let {
    ref = $bindable(null),
    as = 'div',
    direction = 'column',
    gap = 'md',
    align,
    justify,
    wrap,
    children,
    class: className,
    style,
    ...props
  }: Props = $props()

  const variables = $derived(
    mergeVariables(
      responsiveVariable(
        withBase(direction, 'column'),
        '--layout-direction',
        layout.direction,
        directionCss,
      ),
      responsiveVariable(gap, '--layout-gap', layout.gap, space),
      responsiveVariable(align, '--layout-align', layout.align, alignCss),
      responsiveVariable(
        justify,
        '--layout-justify',
        layout.justify,
        justifyCss,
      ),
    ),
  )
</script>

<svelte:element
  data-component="Stack.Root"
  this={as}
  bind:this={ref}
  class={cx(stack({ wrap }), variables.classes, className)}
  style={joinStyle(variables.style, style)}
  {...props}
>
  {@render children?.()}
</svelte:element>
