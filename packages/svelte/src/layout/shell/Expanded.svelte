<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { shell } from '@guillaumecatel/recipes/layout/shell'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /**
   * Content of the sidebar shown only while it is expanded (a brand name).
   * It renders no box of its own (`display: contents`).
   */
  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<div
  data-component="Shell.Expanded"
  bind:this={ref}
  class={cx(shell().expanded(), className)}
  {...props}
>
  {@render children?.()}
</div>
