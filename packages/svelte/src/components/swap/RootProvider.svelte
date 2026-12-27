<script lang="ts">
  import { Swap } from '@ark-ui/svelte/swap'

  import { swap } from '@guillaumecatel/recipes/components/swap'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setSwapVariants } from './context'

  interface Props extends Swap.RootProviderProps, VariantProps<typeof swap> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    effect,
    ...props
  }: Props = $props()

  const slots = $derived(swap({ effect }))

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
