<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { shell } from '@guillaumecatel/recipes/layout/shell'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /**
   * Text of the sidebar (a link label, a title): hidden visually once the
   * sidebar is narrowed to icons, still read by assistive technologies.
   * Hidden, it is positioned: keep overlay links outside of it, and put only
   * their text inside.
   */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'span' | 'div'
  }

  let {
    ref = $bindable(null),
    as = 'span',
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<svelte:element
  data-component="Shell.Label"
  this={as}
  bind:this={ref}
  class={cx(shell().label(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
