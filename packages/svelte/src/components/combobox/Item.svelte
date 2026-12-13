<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'
  import { cx } from 'tailwind-variants/utils'

  import { useComboboxVariants } from './context'

  interface Props extends Combobox.ItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.Item
  data-component="Combobox.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.Item>
