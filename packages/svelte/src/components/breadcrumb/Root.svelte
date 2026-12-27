<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { breadcrumb } from '@guillaumecatel/recipes/components/breadcrumb'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Names the navigation, in the language of the page. */
    'aria-label': string
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(breadcrumb().root(), className))
</script>

<nav
  data-component="Breadcrumb.Root"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</nav>
