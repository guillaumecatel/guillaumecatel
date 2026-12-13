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

  const classes = $derived(cx(styles().item(), className))
</script>

<li
  data-component="Breadcrumb.Item"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</li>
