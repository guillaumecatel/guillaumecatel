<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.TableRowProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.TableRow
  data-component="DatePicker.TableRow"
  bind:ref
  class={cx(tw.slots.tableRow(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.TableRow>
