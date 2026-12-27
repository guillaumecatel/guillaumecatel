<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useComboboxVariants } from './context'

  interface Props extends Combobox.EmptyProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.Empty
  data-component="Combobox.Empty"
  bind:ref
  class={cx(tw.slots.empty(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.Empty>
