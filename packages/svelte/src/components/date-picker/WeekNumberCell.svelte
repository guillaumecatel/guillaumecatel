<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.WeekNumberCellProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.WeekNumberCell
  data-component="DatePicker.WeekNumberCell"
  bind:ref
  class={cx(tw.slots.weekNumberCell(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.WeekNumberCell>
