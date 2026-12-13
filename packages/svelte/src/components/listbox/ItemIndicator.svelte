<script lang="ts">
  import { Listbox } from '@ark-ui/svelte/listbox'
  import { cx } from 'tailwind-variants/utils'

  import { useListboxVariants } from './context'

  interface Props extends Listbox.ItemIndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useListboxVariants()
</script>

<Listbox.ItemIndicator
  data-component="Listbox.ItemIndicator"
  bind:ref
  class={cx(tw.slots.itemIndicator(), className)}
  {...props}
>
  {@render children?.()}
</Listbox.ItemIndicator>
