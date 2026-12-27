<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends Omit<DatePicker.YearSelectProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.YearSelect
  data-component="DatePicker.YearSelect"
  bind:ref
  class={cx(tw.slots.yearSelect(), className)}
  {...props}
/>
