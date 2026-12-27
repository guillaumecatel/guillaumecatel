<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMenuVariants } from './context'

  interface Props extends Menu.CheckboxItemProps {}

  let {
    ref = $bindable(null),
    checked = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.CheckboxItem
  data-component="Menu.CheckboxItem"
  bind:ref
  bind:checked
  class={cx(tw.slots.checkboxItem(), className)}
  {...props}
>
  {@render children?.()}
</Menu.CheckboxItem>
