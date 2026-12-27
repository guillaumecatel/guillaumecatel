<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useComboboxVariants } from './context'

  interface Props extends Combobox.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.Control
  data-component="Combobox.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.Control>
