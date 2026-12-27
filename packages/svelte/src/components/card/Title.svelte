<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCardVariants } from './context'

  interface Props extends HTMLAttributes<HTMLHeadingElement> {
    ref?: HTMLHeadingElement | null
    /** Heading level, for the document outline. */
    level?: 2 | 3 | 4 | 5 | 6
  }

  let {
    ref = $bindable(null),
    level = 3,
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCardVariants()
</script>

<svelte:element
  data-component="Card.Title"
  this={`h${level}`}
  bind:this={ref}
  class={cx(tw.slots.title(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
