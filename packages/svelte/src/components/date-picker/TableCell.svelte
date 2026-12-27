<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.TableCellProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.TableCell
  data-component="DatePicker.TableCell"
  bind:ref
  class={cx(tw.slots.tableCell(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.TableCell>
