<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setNumberInputVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends NumberInput.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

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
