<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'

  import { numberInput } from '@guillaumecatel/recipes/components/number-input'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setNumberInputVariants } from './context'

  interface Props
    extends NumberInput.RootProviderProps,
      VariantProps<typeof numberInput> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(numberInput({ size }))

  setNumberInputVariants({
    get slots() {
      return slots
    },
  })
</script>

<NumberInput.RootProvider
  data-component="NumberInput.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</NumberInput.RootProvider>
