<script lang="ts">
  import { Listbox } from '@ark-ui/svelte/listbox'
  import { cx } from 'tailwind-variants/utils'

  import { useListboxVariants } from './context'

  interface Props extends Listbox.ItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useListboxVariants()
</script>

<Listbox.Item
  data-component="Listbox.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</Listbox.Item>
