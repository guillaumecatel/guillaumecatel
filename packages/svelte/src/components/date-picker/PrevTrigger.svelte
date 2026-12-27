<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.PrevTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.PrevTrigger
  data-component="DatePicker.PrevTrigger"
  bind:ref
  class={cx(tw.slots.prevTrigger(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.PrevTrigger>
