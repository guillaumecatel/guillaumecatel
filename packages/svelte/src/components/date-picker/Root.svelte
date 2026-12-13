<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setDatePickerVariants } from './context'
  import { styles } from './styles'

  interface Props extends DatePicker.RootProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    focusedValue = $bindable(),
    open = $bindable(),
    view = $bindable(),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setDatePickerVariants({
    get slots() {
      return slots
    },
  })
</script>

<DatePicker.Root
  data-component="DatePicker.Root"
  bind:ref
  bind:value
  bind:focusedValue
  bind:open
  bind:view
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.Root>
