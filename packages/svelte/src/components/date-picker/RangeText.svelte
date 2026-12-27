<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.RangeTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.RangeText
  data-component="DatePicker.RangeText"
  bind:ref
  class={cx(tw.slots.rangeText(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.RangeText>
