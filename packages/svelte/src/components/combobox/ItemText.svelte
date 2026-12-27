<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useComboboxVariants } from './context'

  interface Props extends Combobox.ItemTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.ItemText
  data-component="Combobox.ItemText"
  bind:ref
  class={cx(tw.slots.itemText(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.ItemText>
