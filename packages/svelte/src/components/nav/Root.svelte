<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { nav } from '@guillaumecatel/recipes/components/nav'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Name of the navigation (“Main”): a page may have several. */
    label: string
  }

  let {
    ref = $bindable(null),
    label,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<nav
  data-component="Nav.Root"
  bind:this={ref}
  aria-label={label}
  class={cx(nav().root(), className)}
  {...props}
>
  {@render children?.()}
</nav>
