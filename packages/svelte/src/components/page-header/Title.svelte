<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'h1' | 'h2'
  }

  let {
    ref = $bindable(null),
    as = 'h1',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles().title(), className))
</script>

<svelte:element
  data-component="PageHeader.Title"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
