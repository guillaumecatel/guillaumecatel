<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useComboboxVariants } from './context'

  interface Props extends Combobox.ClearTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.ClearTrigger
  data-component="Combobox.ClearTrigger"
  bind:ref
  class={cx(tw.slots.clearTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.ClearTrigger>
