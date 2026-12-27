<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSelectVariants } from './context'

  interface Props extends Select.ItemIndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.ItemIndicator
  data-component="Select.ItemIndicator"
  bind:ref
  class={cx(tw.slots.itemIndicator(), className)}
  {...props}
>
  {@render children?.()}
</Select.ItemIndicator>
