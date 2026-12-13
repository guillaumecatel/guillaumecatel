<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'
  import { cx } from 'tailwind-variants/utils'

  import { useSelectVariants } from './context'

  interface Props extends Select.ItemGroupLabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.ItemGroupLabel
  data-component="Select.ItemGroupLabel"
  bind:ref
  class={cx(tw.slots.itemGroupLabel(), className)}
  {...props}
>
  {@render children?.()}
</Select.ItemGroupLabel>
