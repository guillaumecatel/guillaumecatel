<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { type Size, styles } from './styles'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered heading, after the level of the section in the page. */
    as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span'
    /** Text style, independent of the level. */
    size?: Size
  }

  let {
    ref = $bindable(null),
    as = 'h2',
    size = 'lg',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles({ size }).title(), className))
</script>

<svelte:element
  data-component="Section.Title"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
