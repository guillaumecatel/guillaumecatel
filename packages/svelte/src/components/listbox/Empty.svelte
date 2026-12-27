<script lang="ts">
  import { Listbox } from '@ark-ui/svelte/listbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useListboxVariants } from './context'

  interface Props extends Listbox.EmptyProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useListboxVariants()
</script>

<Listbox.Empty
  data-component="Listbox.Empty"
  bind:ref
  class={cx(tw.slots.empty(), className)}
  {...props}
>
  {@render children?.()}
</Listbox.Empty>
