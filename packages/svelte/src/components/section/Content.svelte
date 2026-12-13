<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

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

  const classes = $derived(cx(styles({ bleed, fade }).content(), className))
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
