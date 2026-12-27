<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMenuVariants } from './context'

  interface Props extends Menu.ArrowTipProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.ArrowTip
  data-component="Menu.ArrowTip"
  bind:ref
  class={cx(tw.slots.arrowTip(), className)}
  {...props}
>
  {@render children?.()}
</Menu.ArrowTip>
