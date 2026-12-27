<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.ViewControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.ViewControl
  data-component="DatePicker.ViewControl"
  bind:ref
  class={cx(tw.slots.viewControl(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.ViewControl>
