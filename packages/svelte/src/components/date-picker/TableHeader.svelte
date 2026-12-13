<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.TableHeaderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.TableHeader
  data-component="DatePicker.TableHeader"
  bind:ref
  class={cx(tw.slots.tableHeader(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.TableHeader>
