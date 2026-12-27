<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.TableProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.Table
  data-component="DatePicker.Table"
  class={cx(tw.slots.table(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.Table>
