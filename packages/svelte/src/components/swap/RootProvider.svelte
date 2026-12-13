<script lang="ts">
  import { Swap } from '@ark-ui/svelte/swap'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setSwapVariants } from './context'
  import { styles } from './styles'

  interface Props extends Swap.RootProviderProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    effect,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ effect }))

  setSwapVariants({
    get slots() {
      return slots
    },
  })
</script>

<Swap.RootProvider
  data-component="Swap.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Swap.RootProvider>
