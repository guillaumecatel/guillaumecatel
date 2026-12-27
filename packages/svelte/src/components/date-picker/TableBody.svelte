<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.TableBodyProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.TableBody
  data-component="DatePicker.TableBody"
  bind:ref
  class={cx(tw.slots.tableBody(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.TableBody>
