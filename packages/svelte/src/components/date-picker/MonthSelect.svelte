<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends Omit<DatePicker.MonthSelectProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.MonthSelect
  data-component="DatePicker.MonthSelect"
  bind:ref
  class={cx(tw.slots.monthSelect(), className)}
  {...props}
/>
