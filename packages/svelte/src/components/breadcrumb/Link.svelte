<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLAnchorAttributes {
    ref?: HTMLAnchorElement | null
    href: string
  }

  let {
    ref = $bindable(null),
    href,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles().link(), className))
</script>

<a
  data-component="Breadcrumb.Link"
  bind:this={ref}
  {href}
  class={classes}
  {...props}
>
  {@render children?.()}
</a>
