<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles().page(), className))
</script>

<span
  data-component="Breadcrumb.Page"
  bind:this={ref}
  class={classes}
  aria-current="page"
  {...props}
>
  {@render children?.()}
</span>
