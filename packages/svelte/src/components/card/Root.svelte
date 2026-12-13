<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setCardVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLDivElement>,
      VariantProps<typeof styles> {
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

  const slots = $derived(styles({ variant, size }))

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
