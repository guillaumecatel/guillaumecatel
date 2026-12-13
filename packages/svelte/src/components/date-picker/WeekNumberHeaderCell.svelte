<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.WeekNumberHeaderCellProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.WeekNumberHeaderCell
  data-component="DatePicker.WeekNumberHeaderCell"
  bind:ref
  class={cx(tw.slots.weekNumberHeaderCell(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.WeekNumberHeaderCell>
