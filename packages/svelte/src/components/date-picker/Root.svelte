<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { datePicker } from '@guillaumecatel/recipes/components/date-picker'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setDatePickerVariants } from './context'

  interface Props
    extends DatePicker.RootProps,
      VariantProps<typeof datePicker> {}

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

  const slots = $derived(datePicker({ size }))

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
