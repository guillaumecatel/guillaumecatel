<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.NextTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.NextTrigger
  data-component="DatePicker.NextTrigger"
  bind:ref
  class={cx(tw.slots.nextTrigger(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.NextTrigger>
