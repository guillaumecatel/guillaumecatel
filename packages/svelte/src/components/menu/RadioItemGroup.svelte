<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMenuVariants } from './context'

  interface Props extends Menu.RadioItemGroupProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.RadioItemGroup
  data-component="Menu.RadioItemGroup"
  bind:ref
  bind:value
  class={cx(tw.slots.radioItemGroup(), className)}
  {...props}
>
  {@render children?.()}
</Menu.RadioItemGroup>
