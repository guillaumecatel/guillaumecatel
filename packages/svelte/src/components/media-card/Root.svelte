<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { mediaCard } from '@guillaumecatel/recipes/components/media-card'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      Pick<VariantProps<typeof mediaCard>, 'interactive'> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'li' | 'article'
  }

  let {
    ref = $bindable(null),
    as = 'div',
    interactive,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(mediaCard({ interactive }).root(), className))
</script>

<svelte:element
  data-component="MediaCard.Root"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
