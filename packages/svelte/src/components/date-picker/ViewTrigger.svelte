<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.ViewTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.ViewTrigger
  data-component="DatePicker.ViewTrigger"
  bind:ref
  class={cx(tw.slots.viewTrigger(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.ViewTrigger>
