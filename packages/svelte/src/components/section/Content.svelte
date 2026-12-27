<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { section } from '@guillaumecatel/recipes/components/section'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'ul' | 'ol'
    /**
     * Fills the gutters of the container, the content still aligned with the
     * title: a carousel scrolls to the edges.
     */
    bleed?: boolean
    /** Fades the content out at its edges (over the gutters when it bleeds). */
    fade?: boolean
  }

  let {
    ref = $bindable(null),
    as = 'div',
    bleed = false,
    fade = false,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(section({ bleed, fade }).content(), className))
</script>

<svelte:element
  data-component="Section.Content"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
