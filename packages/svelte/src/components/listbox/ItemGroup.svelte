<script lang="ts">
  import { Listbox } from '@ark-ui/svelte/listbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useListboxVariants } from './context'

  interface Props extends Listbox.ItemGroupProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useListboxVariants()
</script>

<Listbox.ItemGroup
  data-component="Listbox.ItemGroup"
  bind:ref
  class={cx(tw.slots.itemGroup(), className)}
  {...props}
>
  {@render children?.()}
</Listbox.ItemGroup>
