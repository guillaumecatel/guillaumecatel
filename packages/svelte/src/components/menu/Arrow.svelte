<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMenuVariants } from './context'

  interface Props extends Menu.ArrowProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.Arrow
  data-component="Menu.Arrow"
  bind:ref
  class={cx(tw.slots.arrow(), className)}
  {...props}
>
  {@render children?.()}
</Menu.Arrow>
