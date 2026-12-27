<script lang="ts">
  import { Listbox } from '@ark-ui/svelte/listbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useListboxVariants } from './context'

  interface Props extends Listbox.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useListboxVariants()
</script>

<Listbox.Label
  data-component="Listbox.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</Listbox.Label>
