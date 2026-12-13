<script lang="ts">
  import { PinInput } from '@ark-ui/svelte/pin-input'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setPinInputVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends PinInput.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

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
