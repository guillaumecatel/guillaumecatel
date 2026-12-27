<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { shell } from '@guillaumecatel/recipes/layout/shell'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /** Main area: it scrolls on its own. */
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

<main
  data-component="Shell.Main"
  bind:this={ref}
  class={cx(shell().main(), className)}
  {...props}
>
  {@render children?.()}
</main>
