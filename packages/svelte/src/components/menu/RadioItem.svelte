<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMenuVariants } from './context'

  interface Props extends Menu.RadioItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.RadioItem
  data-component="Menu.RadioItem"
  bind:ref
  class={cx(tw.slots.radioItem(), className)}
  {...props}
>
  {@render children?.()}
</Menu.RadioItem>
