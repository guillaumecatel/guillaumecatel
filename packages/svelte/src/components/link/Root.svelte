<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements'

  import { link } from '@guillaumecatel/recipes/components/link'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAnchorAttributes, VariantProps<typeof link> {
    ref?: HTMLAnchorElement | null
    href: string
    /** The link leads to the current page (`aria-current="page"`). */
    current?: boolean
  }

  let {
    ref = $bindable(null),
    href,
    tone,
    underline,
    overlay,
    current,
    target,
    rel,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<!-- A new tab does not get access to this page (`noopener`). -->
<a
  data-component="Link.Root"
  bind:this={ref}
  {href}
  {target}
  rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
  aria-current={current ? 'page' : undefined}
  class={cx(link({ tone, underline, overlay }), className)}
  {...props}
>
  {@render children?.()}
</a>
