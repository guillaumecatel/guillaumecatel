<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMenuVariants } from './context'

  interface Props extends Menu.ItemGroupLabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.ItemGroupLabel
  data-component="Menu.ItemGroupLabel"
  bind:ref
  class={cx(tw.slots.itemGroupLabel(), className)}
  {...props}
>
  {@render children?.()}
</Menu.ItemGroupLabel>
