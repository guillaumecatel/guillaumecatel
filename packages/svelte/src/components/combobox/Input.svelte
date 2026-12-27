<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useComboboxVariants } from './context'

  interface Props extends Omit<Combobox.InputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.Input
  data-component="Combobox.Input"
  bind:ref
  class={cx(tw.slots.input(), className)}
  {...props}
/>
