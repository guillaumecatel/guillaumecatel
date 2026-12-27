<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import {
    above as aboveClasses,
    below as belowClasses,
    show,
  } from '@guillaumecatel/recipes/layout/show'
  import type { Breakpoint } from '@guillaumecatel/recipes/lib/responsive'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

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
    show({ visible: above === undefined }),
    above && aboveClasses[above],
    below && belowClasses[below],
    className,
  )}
  {...props}
>
  {@render children?.()}
</div>
