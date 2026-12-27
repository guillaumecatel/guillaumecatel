<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useComboboxVariants } from './context'

  interface Props extends Combobox.ItemGroupProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.ItemGroup
  data-component="Combobox.ItemGroup"
  bind:ref
  class={cx(tw.slots.itemGroup(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.ItemGroup>
