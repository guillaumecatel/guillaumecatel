<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements'

  import { skipLink } from '@guillaumecatel/recipes/components/skip-link'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAnchorAttributes {
    ref?: HTMLAnchorElement | null
    /** The main content (`#main`): give it `tabindex="-1"` to take the focus. */
    href: string
  }

  let {
    ref = $bindable(null),
    href,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<a
  data-component="SkipLink.Root"
  bind:this={ref}
  {href}
  class={cx(skipLink(), className)}
  {...props}
>
  {@render children?.()}
</a>
