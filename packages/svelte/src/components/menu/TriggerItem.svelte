<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMenuVariants } from './context'

  interface Props extends Menu.TriggerItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.TriggerItem
  data-component="Menu.TriggerItem"
  bind:ref
  class={cx(tw.slots.triggerItem(), className)}
  {...props}
>
  {@render children?.()}
</Menu.TriggerItem>
