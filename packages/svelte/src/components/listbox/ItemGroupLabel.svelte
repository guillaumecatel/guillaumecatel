<script lang="ts">
  import { Listbox } from '@ark-ui/svelte/listbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useListboxVariants } from './context'

  interface Props extends Listbox.ItemGroupLabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useListboxVariants()
</script>

<Listbox.ItemGroupLabel
  data-component="Listbox.ItemGroupLabel"
  bind:ref
  class={cx(tw.slots.itemGroupLabel(), className)}
  {...props}
>
  {@render children?.()}
</Listbox.ItemGroupLabel>
