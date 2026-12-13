<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'span'
  }

  let {
    ref = $bindable(null),
    as = 'div',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles().content(), className))
</script>

<svelte:element
  data-component="MediaCard.Content"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
