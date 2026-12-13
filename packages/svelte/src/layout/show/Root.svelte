<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import type { Breakpoint } from '../../utils/responsive'
  import {
    above as aboveClasses,
    below as belowClasses,
    styles,
  } from './styles'

  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
    /** Shown from this breakpoint up (`breakpoint.*` tokens). */
    above?: Breakpoint
    /** Shown below this breakpoint only. With `above`, it must be larger. */
    below?: Breakpoint
  }

  let {
    ref = $bindable(null),
    above,
    below,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<!-- CSS only: the content is rendered on the server and never flashes. -->
<div
  data-component="Show.Root"
  bind:this={ref}
  class={cx(
    styles({ visible: above === undefined }),
    above && aboveClasses[above],
    below && belowClasses[below],
    className,
  )}
  {...props}
>
  {@render children?.()}
</div>
