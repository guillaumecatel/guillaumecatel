<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { shell } from '@guillaumecatel/recipes/layout/shell'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /** Frame of the application, the height of the viewport. */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<div
  data-component="Shell.Root"
  bind:this={ref}
  class={cx(shell().root(), className)}
  {...props}
>
  {@render children?.()}
</div>
