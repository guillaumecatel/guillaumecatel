<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.TableHeadProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.TableHead
  data-component="DatePicker.TableHead"
  bind:ref
  class={cx(tw.slots.tableHead(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.TableHead>
