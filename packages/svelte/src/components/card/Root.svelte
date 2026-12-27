<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { card } from '@guillaumecatel/recipes/components/card'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setCardVariants } from './context'

  interface Props
    extends HTMLAttributes<HTMLDivElement>,
      VariantProps<typeof card> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    variant,
    size,
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = $derived(card({ variant, size }))

  setCardVariants({
    get slots() {
      return slots
    },
  })
</script>

<div
  data-component="Card.Root"
  bind:this={ref}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</div>
