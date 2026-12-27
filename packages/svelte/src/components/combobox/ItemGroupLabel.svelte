<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useComboboxVariants } from './context'

  interface Props extends Combobox.ItemGroupLabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.ItemGroupLabel
  data-component="Combobox.ItemGroupLabel"
  bind:ref
  class={cx(tw.slots.itemGroupLabel(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.ItemGroupLabel>
