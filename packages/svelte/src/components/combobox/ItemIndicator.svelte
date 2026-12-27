<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useComboboxVariants } from './context'

  interface Props extends Combobox.ItemIndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.ItemIndicator
  data-component="Combobox.ItemIndicator"
  bind:ref
  class={cx(tw.slots.itemIndicator(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.ItemIndicator>
