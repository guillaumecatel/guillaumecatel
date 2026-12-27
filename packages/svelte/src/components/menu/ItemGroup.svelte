<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMenuVariants } from './context'

  interface Props extends Menu.ItemGroupProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.ItemGroup
  data-component="Menu.ItemGroup"
  bind:ref
  class={cx(tw.slots.itemGroup(), className)}
  {...props}
>
  {@render children?.()}
</Menu.ItemGroup>
