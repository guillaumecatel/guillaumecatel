<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.TableCellTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.TableCellTrigger
  data-component="DatePicker.TableCellTrigger"
  bind:ref
  class={cx(tw.slots.tableCellTrigger(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.TableCellTrigger>
