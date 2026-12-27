<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCardVariants } from './context'

  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCardVariants()
</script>

<div
  data-component="Card.Footer"
  bind:this={ref}
  class={cx(tw.slots.footer(), className)}
  {...props}
>
  {@render children?.()}
</div>
