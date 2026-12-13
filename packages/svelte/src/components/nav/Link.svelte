<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /** A link with an icon and a label; give it the `layout` of its list. */
  interface Props extends HTMLAnchorAttributes, VariantProps<typeof styles> {
    ref?: HTMLAnchorElement | null
    href: string
    /** The link leads to the current page (`aria-current="page"`). */
    current?: boolean
  }

  let {
    ref = $bindable(null),
    href,
    layout,
    current,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<a
  data-component="Nav.Link"
  bind:this={ref}
  {href}
  aria-current={current ? 'page' : undefined}
  class={cx(styles({ layout }).link(), className)}
  {...props}
>
  {@render children?.()}
</a>
