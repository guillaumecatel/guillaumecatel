<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.PositionerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.Positioner
  data-component="DatePicker.Positioner"
  bind:ref
  class={cx(tw.slots.positioner(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.Positioner>
