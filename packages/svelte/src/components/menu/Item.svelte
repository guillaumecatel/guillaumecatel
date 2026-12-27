<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMenuVariants } from './context'

  interface Props extends Menu.ItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.Item
  data-component="Menu.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</Menu.Item>
