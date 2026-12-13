<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setDatePickerVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends DatePicker.RootProviderProps,
      VariantProps<typeof styles> {}

  let { value, children, class: className, size, ...props }: Props = $props()

  const slots = $derived(styles({ size }))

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
