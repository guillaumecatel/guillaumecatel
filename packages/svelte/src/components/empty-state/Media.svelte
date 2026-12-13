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

  const classes = $derived(cx(styles().media(), className))
</script>

<div
  data-component="EmptyState.Media"
  bind:this={ref}
  class={classes}
  aria-hidden="true"
  {...props}
>
  {@render children?.()}
</div>
