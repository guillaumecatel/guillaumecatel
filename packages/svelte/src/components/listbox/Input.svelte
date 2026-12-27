<script lang="ts">
  import { Listbox } from '@ark-ui/svelte/listbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useListboxVariants } from './context'

  interface Props extends Omit<Listbox.InputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useListboxVariants()
</script>

<Listbox.Input
  data-component="Listbox.Input"
  bind:ref
  class={cx(tw.slots.input(), className)}
  {...props}
/>
