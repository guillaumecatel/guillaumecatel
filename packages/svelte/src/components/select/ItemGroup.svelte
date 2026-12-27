<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSelectVariants } from './context'

  interface Props extends Select.ItemGroupProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.ItemGroup
  data-component="Select.ItemGroup"
  bind:ref
  class={cx(tw.slots.itemGroup(), className)}
  {...props}
>
  {@render children?.()}
</Select.ItemGroup>
