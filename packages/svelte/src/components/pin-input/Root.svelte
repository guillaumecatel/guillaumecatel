<script lang="ts">
  import { PinInput } from '@ark-ui/svelte/pin-input'

  import { pinInput } from '@guillaumecatel/recipes/components/pin-input'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setPinInputVariants } from './context'

  interface Props extends PinInput.RootProps, VariantProps<typeof pinInput> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    size,
    // A filled dot in each empty cell (Ark UI draws a ring, `○`, inside the
    // round cell).
    placeholder = '●',
    ...props
  }: Props = $props()

  const slots = $derived(pinInput({ size }))

  setPinInputVariants({
    get slots() {
      return slots
    },
  })
</script>

<PinInput.Root
  data-component="PinInput.Root"
  bind:ref
  bind:value
  {placeholder}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</PinInput.Root>
