<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import * as layout from '../../recipes/layout'
  import {
    autoColumns,
    type Columns,
    columns as columnsCss,
    joinStyle,
    type LayoutElement,
    type Space,
    space,
  } from '../../utils/layout'
  import {
    mergeVariables,
    type Responsive,
    responsiveVariable,
  } from '../../utils/responsive'
  import { styles } from './styles'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: LayoutElement
    /**
     * Narrowest width of an item (`space.*` tokens): the grid fits as many
     * columns as it can, without breakpoints. Takes precedence over `columns`.
     */
    minItemWidth?: Space
    /** Number of equal columns, when the layout needs a fixed count. */
    columns?: Responsive<Columns>
    /** Space between the items (`space.*` tokens). */
    gap?: Responsive<Space>
  }

  let {
    ref = $bindable(null),
    as = 'div',
    minItemWidth,
    columns,
    gap = 'md',
    children,
    class: className,
    style,
    ...props
  }: Props = $props()

  const variables = $derived(
    mergeVariables(
      minItemWidth
        ? responsiveVariable(
            minItemWidth,
            '--layout-columns',
            layout.columns,
            autoColumns,
          )
        : responsiveVariable(
            columns ?? 1,
            '--layout-columns',
            layout.columns,
            columnsCss,
          ),
      responsiveVariable(gap, '--layout-gap', layout.gap, space),
    ),
  )
</script>

<svelte:element
  data-component="Grid.Root"
  this={as}
  bind:this={ref}
  class={cx(styles(), variables.classes, className)}
  style={joinStyle(variables.style, style)}
  {...props}
>
  {@render children?.()}
</svelte:element>
