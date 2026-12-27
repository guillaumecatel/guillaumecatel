<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { datePicker } from '@guillaumecatel/recipes/components/date-picker'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setDatePickerVariants } from './context'

  interface Props
    extends DatePicker.RootProviderProps,
      VariantProps<typeof datePicker> {}

  let { value, children, class: className, size, ...props }: Props = $props()

  const slots = $derived(datePicker({ size }))

  setDatePickerVariants({
    get slots() {
      return slots
    },
  })
</script>

<DatePicker.RootProvider
  data-component="DatePicker.RootProvider"
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.RootProvider>
