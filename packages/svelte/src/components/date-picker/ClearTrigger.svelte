<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.ClearTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.ClearTrigger
  data-component="DatePicker.ClearTrigger"
  bind:ref
  class={cx(tw.slots.clearTrigger(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.ClearTrigger>
