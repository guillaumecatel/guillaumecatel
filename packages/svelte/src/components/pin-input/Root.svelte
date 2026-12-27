<script lang="ts">
  import { PinInput } from '@ark-ui/svelte/pin-input'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setPinInputVariants } from './context'
  import { styles } from './styles'

  interface Props extends PinInput.RootProps, VariantProps<typeof styles> {}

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

  const slots = $derived(styles({ size }))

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
