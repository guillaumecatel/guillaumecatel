<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { skeleton } from '@guillaumecatel/recipes/components/skeleton'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    ref?: HTMLSpanElement | null
    /** Width over height; `auto` takes the height given by the layout. */
    ratio?: 'auto' | 'square' | 'landscape' | 'portrait' | 'video'
    /**
     * `full` fills its container; `sm`, `md` and `lg` are square thumbnails;
     * `control-*` the square of an icon button of that size.
     */
    size?:
      | 'full'
      | 'sm'
      | 'md'
      | 'lg'
      | 'control-sm'
      | 'control-md'
      | 'control-lg'
    shape?: 'square' | 'rounded' | 'circle'
  }

  let {
    ref = $bindable(null),
    ratio,
    size,
    shape,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(
    cx(skeleton({ ratio, size, shape }).block(), className),
  )
</script>

<span
  data-component="Skeleton.Block"
  bind:this={ref}
  aria-hidden="true"
  class={classes}
  {...props}
></span>
