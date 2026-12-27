<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.PresetTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.PresetTrigger
  data-component="DatePicker.PresetTrigger"
  bind:ref
  class={cx(tw.slots.presetTrigger(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.PresetTrigger>
