<script lang="ts">
  import { PinInput } from '@ark-ui/svelte/pin-input'

  import { pinInput } from '@guillaumecatel/recipes/components/pin-input'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setPinInputVariants } from './context'

  interface Props
    extends PinInput.RootProviderProps,
      VariantProps<typeof pinInput> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(pinInput({ size }))

  setPinInputVariants({
    get slots() {
      return slots
    },
  })
</script>

<PinInput.RootProvider
  data-component="PinInput.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</PinInput.RootProvider>
