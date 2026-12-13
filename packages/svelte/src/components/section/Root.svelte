<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'section' | 'div' | 'article' | 'aside'
  }

  let {
    ref = $bindable(null),
    as = 'section',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles().root(), className))
</script>

<svelte:element
  data-component="Section.Root"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
